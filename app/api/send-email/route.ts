import nodemailer from 'nodemailer';
import { google } from 'googleapis';
import { NextRequest, NextResponse } from 'next/server';

const leadSheetBySource = new Map([
  ['Farmhouses', 'Farmhouses'],
  ['Prefab Offices', 'Google Site offices'],
  ['ContainerHomes', 'ContainerHomes'],
  ['Container Offices', 'Google container offices'],
]);
const leadSheetNames = new Set([
  ...leadSheetBySource.values(),
  'Free Calls',
]);
const allowedLeadSources = new Set([
  ...leadSheetBySource.keys(),
  'Free Calls',
]);
const budgetRanges = new Set([
  '₹5 - 10 Lakhs',
  '₹10 - 15 Lakhs',
  '₹15 - 20 Lakhs',
  '₹20L - 1Cr+',
]);

function getSheetRange(sheetName: string, cells: string): string {
  return `'${sheetName.replace(/'/g, "''")}'!${cells}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const budgetRange =
      typeof body.budgetRange === 'string' ? body.budgetRange.trim() : '';
    const plotLocation =
      typeof body.plotLocation === 'string' ? body.plotLocation.trim() : '';
    const source = typeof body.source === 'string' ? body.source : '';
    const pageSource =
      typeof body.pageSource === 'string' ? body.pageSource : '';
    const configuration =
      typeof body.configuration === 'string' ? body.configuration.trim() : '';
    const isFreeCall = source === 'Free Calls';

    if (
      isFreeCall
        ? (
            !name ||
            !/^\d{10}$/.test(phone) ||
            !allowedLeadSources.has(source) ||
            (pageSource !== '' && !leadSheetBySource.has(pageSource))
          )
        : (
            !name ||
            !/^\d{10}$/.test(phone) ||
            !plotLocation ||
            !budgetRanges.has(budgetRange) ||
            !allowedLeadSources.has(source) ||
            !leadSheetBySource.has(source)
        )
    ) {
      return NextResponse.json(
        isFreeCall
          ? { error: 'Name and a valid 10-digit mobile number are required' }
          : { error: 'Name, 10-digit phone, plot location, budget and valid source are required' },
        { status: 400 }
      );
    }

    const destinationSheetName = isFreeCall
      ? pageSource
        ? leadSheetBySource.get(pageSource)
        : 'Free Calls'
      : leadSheetBySource.get(source);
    if (!destinationSheetName) {
      return NextResponse.json(
        { error: 'Invalid lead destination' },
        { status: 400 }
      );
    }

    const smtpEmail = process.env.SMTP_EMAIL;
    const smtpPassword = process.env.SMTP_PASSWORD;
    const recipientEmail = process.env.RECIPIENT_EMAIL;
    const googleClientEmail = process.env.GOOGLE_CLIENT_EMAIL;
    const googlePrivateKey = process.env.GOOGLE_PRIVATE_KEY;
    const googleSheetId = process.env.GOOGLE_SHEET_ID;
    const isEmailConfigured =
      Boolean(smtpEmail && smtpPassword && recipientEmail);
    const isSheetsConfigured = Boolean(
      googleClientEmail && googlePrivateKey && googleSheetId
    );

    if (!isEmailConfigured && (!isFreeCall || !isSheetsConfigured)) {
      console.error(isFreeCall ? 'No lead destination is configured:' : 'Missing email configuration:', {
        hasEmail: !!smtpEmail,
        hasPassword: !!smtpPassword,
        hasRecipient: !!recipientEmail,
        hasSheets: isSheetsConfigured,
      });
      return NextResponse.json(
        {
          error: isFreeCall
            ? 'No lead destination is configured. Please check environment variables.'
            : 'Email service not configured. Please check environment variables.',
        },
        { status: 500 }
      );
    }

    if (isEmailConfigured && smtpEmail && smtpPassword && recipientEmail) {
      const appPassword = smtpPassword.replace(/\s/g, '');

      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: smtpEmail,
          pass: appPassword,
        },
      });

      await transporter.sendMail({
        from: smtpEmail,
        to: recipientEmail,
        subject: `New Incoming Lead [${source}]`,
        html: `
          <h2>New Incoming Lead</h2>
          <p><strong>Lead From:</strong> ${source}</p>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          ${email ? `<p><strong>Email:</strong> ${email}</p>` : ''}
          ${configuration ? `<p><strong>Selected configuration:</strong> ${configuration}</p>` : ''}
          <p><strong>Budget Range:</strong> ${budgetRange || 'Not specified'}</p>
          <p><strong>Plot Location:</strong> ${plotLocation || 'Not specified'}</p>
          <p><strong>Submitted at:</strong> ${new Date().toLocaleString()}</p>
        `,
      });
    }
    // Append to Google Sheets if credentials are present. Failures here do not block email sending.
    if (googleClientEmail && googlePrivateKey && googleSheetId) {
      const auth = new google.auth.JWT({
        email: googleClientEmail,
        key: googlePrivateKey.replace(/\\n/g, '\n'),
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });

      const sheets = google.sheets({ version: 'v4', auth });

      try {
        const spreadsheet = await sheets.spreadsheets.get({
          spreadsheetId: googleSheetId,
          fields: 'sheets.properties.title',
        });
        const existingSheetNames = new Set(
          spreadsheet.data.sheets
            ?.map((sheet) => sheet.properties?.title)
            .filter((title): title is string => Boolean(title)) ?? []
        );

        const missingSheetNames = [...leadSheetNames].filter(
          (sheetName) => !existingSheetNames.has(sheetName)
        );
        if (missingSheetNames.length > 0) {
          await sheets.spreadsheets.batchUpdate({
            spreadsheetId: googleSheetId,
            requestBody: {
              requests: missingSheetNames.map((title) => ({
                addSheet: { properties: { title } },
              })),
            },
          });
        }

        if (isFreeCall && destinationSheetName === 'Free Calls') {
          await sheets.spreadsheets.values.update({
            spreadsheetId: googleSheetId,
            range: getSheetRange(destinationSheetName, 'A1:E1'),
            valueInputOption: 'USER_ENTERED',
            requestBody: {
              values: [['Submitted At', 'Name', 'Mobile Number', 'Request', 'Selected Configuration']],
            },
          });
          await sheets.spreadsheets.values.append({
            spreadsheetId: googleSheetId,
            range: getSheetRange(destinationSheetName, 'A:E'),
            valueInputOption: 'USER_ENTERED',
            requestBody: {
              values: [
                [
                  new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
                  name,
                  phone,
                  'Free call request',
                  configuration || 'Not specified',
                ],
              ],
            },
          });
        } else {
          const existing = await sheets.spreadsheets.values.get({
            spreadsheetId: googleSheetId,
            range: getSheetRange(destinationSheetName, 'A:A'),
          });
          const nextRow = Math.max(
            2,
            (existing.data.values?.length ?? 0) + 1
          );
          const submittedAt = new Date().toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
          });

          if (nextRow === 2) {
            await sheets.spreadsheets.values.update({
              spreadsheetId: googleSheetId,
              range: getSheetRange(destinationSheetName, 'A1:H1'),
              valueInputOption: 'USER_ENTERED',
              requestBody: {
                values: [[
                  'Source',
                  'Submitted At',
                  'Name',
                  'Email',
                  'Phone',
                  'Location',
                  'Budget',
                  'Selected Configuration',
                ]],
              },
            });
          }

          await sheets.spreadsheets.values.update({
            spreadsheetId: googleSheetId,
            range: getSheetRange(destinationSheetName, `A${nextRow}:H${nextRow}`),
            valueInputOption: 'USER_ENTERED',
            requestBody: {
              values: [[
                isFreeCall ? pageSource : source,
                submittedAt,
                name,
                email || 'Not specified',
                phone,
                plotLocation || 'Not specified',
                budgetRange || 'Not specified',
                configuration || 'Not specified',
              ]],
            },
          });
      }
      } catch (sheetErr) {
        console.error('Failed to append to Google Sheets:', sheetErr);
        if (!isEmailConfigured) {
          throw sheetErr;
        }
      }
    } else {
      console.warn('Skipping Google Sheets append; GOOGLE_CLIENT_EMAIL/GOOGLE_PRIVATE_KEY/GOOGLE_SHEET_ID missing');
    }

    return NextResponse.json(
      { success: true, message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json(
      { error: 'Failed to submit lead', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}


// import nodemailer from 'nodemailer';
// import { NextRequest, NextResponse } from 'next/server';

// export const runtime = 'nodejs';

// type LeadInput = {
//   name: string;
//   phone: string;
//   email: string;
//   budgetRange?: string;
//   plotLocation?: string;
//   source?: string;
// };

// async function createZohoLead({
//   name,
//   phone,
//   email,
//   budgetRange,
//   plotLocation,
//   source,
// }: LeadInput): Promise<string> {
//   const clientId = process.env.ZOHO_CLIENT_ID;
//   const clientSecret = process.env.ZOHO_CLIENT_SECRET;
//   const refreshToken = process.env.ZOHO_REFRESH_TOKEN;

//   const accountsUrl =
//     process.env.ZOHO_ACCOUNTS_URL ||
//     'https://accounts.zoho.in';

//   const apiUrl =
//     process.env.ZOHO_API_URL ||
//     'https://www.zohoapis.in';

//   if (!clientId || !clientSecret || !refreshToken) {
//     throw new Error('Zoho CRM environment variables are missing');
//   }

//   // Obtain an access token using the refresh token.
//   const tokenResponse = await fetch(
//     `${accountsUrl}/oauth/v2/token`,
//     {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/x-www-form-urlencoded',
//       },
//       body: new URLSearchParams({
//         grant_type: 'refresh_token',
//         client_id: clientId,
//         client_secret: clientSecret,
//         refresh_token: refreshToken,
//       }),
//       cache: 'no-store',
//     }
//   );

//   const tokenData = await tokenResponse.json();

//   if (!tokenResponse.ok || !tokenData.access_token) {
//     console.error('Zoho token request failed:', tokenData);
//     throw new Error('Failed to authenticate with Zoho CRM');
//   }

//   // Prepare the CRM Lead record.
//   const lead = {
//     Last_Name: name.trim(),
//     Phone: phone.trim(),
//     Email: email.trim(),
//     Lead_Source: source || 'Website',
//     Description: [
//       `Form source: ${source || 'Website'}`,
//       `Budget range: ${budgetRange || 'Not specified'}`,
//       `Plot location: ${plotLocation || 'Not specified'}`,
//     ].join('\n'),
//   };

//   const crmResponse = await fetch(`${apiUrl}/crm/v8/Leads`, {
//     method: 'POST',
//     headers: {
//       Authorization: `Zoho-oauthtoken ${tokenData.access_token}`,
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify({ data: [lead] }),
//     cache: 'no-store',
//   });

//   const crmData = await crmResponse.json();
//   const record = crmData.data?.[0];

//   if (!crmResponse.ok || record?.status !== 'success') {
//     console.error('Zoho CRM record creation failed:', crmData);
//     throw new Error('Failed to create Lead in Zoho CRM');
//   }

//   return record.details.id as string;
// }

// export async function POST(request: NextRequest) {
//   try {
//     const body = (await request.json()) as Partial<LeadInput>;
//     const { name, phone, email, budgetRange, plotLocation, source } = body;

//     // Validate required fields.
//     if (
//       typeof name !== 'string' ||
//       !name.trim() ||
//       typeof phone !== 'string' ||
//       !phone.trim() ||
//       typeof email !== 'string' ||
//       !email.trim() ||
//       typeof plotLocation !== 'string' ||
//       !plotLocation.trim()
//     ) {
//       return NextResponse.json(
//         { error: 'Name, phone, email and plot location are required' },
//         { status: 400 }
//       );
//     }

//     // Validate email configuration.
//     if (
//       !process.env.SMTP_EMAIL ||
//       !process.env.SMTP_PASSWORD ||
//       !process.env.RECIPIENT_EMAIL
//     ) {
//       console.error('Email environment variables are missing');

//       return NextResponse.json(
//         { error: 'Email service is not configured' },
//         { status: 500 }
//       );
//     }

//     // Send the email notification.
//     const transporter = nodemailer.createTransport({
//       service: 'gmail',
//       auth: {
//         user: process.env.SMTP_EMAIL,
//         pass: process.env.SMTP_PASSWORD.replace(/\s/g, ''),
//       },
//     });

//     await transporter.sendMail({
//       from: process.env.SMTP_EMAIL,
//       to: process.env.RECIPIENT_EMAIL,
//       subject: `New Incoming Lead [${source || 'Website'}]`,
//       text: [
//         'New Incoming Lead',
//         `Lead From: ${source || 'Website'}`,
//         `Name: ${name.trim()}`,
//         `Phone: ${phone.trim()}`,
//         `Email: ${email.trim()}`,
//         `Budget Range: ${budgetRange || 'Not specified'}`,
//         `Plot Location: ${plotLocation || 'Not specified'}`,
//         `Submitted at: ${new Date().toLocaleString('en-IN', {
//           timeZone: 'Asia/Kolkata',
//         })}`,
//       ].join('\n'),
//     });

//     // Create the Lead in Zoho CRM.
//     const leadId = await createZohoLead({
//       name: name.trim(),
//       phone: phone.trim(),
//       email: email.trim(),
//       budgetRange,
//       plotLocation,
//       source,
//     });

//     return NextResponse.json(
//       {
//         success: true,
//         message: 'Email sent and lead saved to Zoho CRM',
//         leadId,
//       },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error('Lead submission error:', error);

//     return NextResponse.json(
//       { error: 'Lead submission could not be completed' },
//       { status: 500 }
//     );
//   }
// }