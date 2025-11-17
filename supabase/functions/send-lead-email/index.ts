import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface LeadData {
  fullName: string;
  email: string;
  phone: string;
  cep: string;
  interest: string;
  income: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const leadData: LeadData = await req.json();
    console.log("Received lead data:", leadData);

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: linear-gradient(135deg, #001e5e 0%, #000000 100%);
              color: white;
              padding: 30px;
              text-align: center;
              border-radius: 8px 8px 0 0;
            }
            .content {
              background: #ffffff;
              padding: 30px;
              border: 1px solid #ededed;
            }
            .field {
              margin-bottom: 15px;
              padding: 10px;
              background: #f5f5f5;
              border-radius: 4px;
            }
            .label {
              font-weight: bold;
              color: #001e5e;
              margin-bottom: 5px;
            }
            .value {
              color: #333;
            }
            .footer {
              background: #ededed;
              padding: 20px;
              text-align: center;
              border-radius: 0 0 8px 8px;
              font-size: 12px;
              color: #666;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎯 Novo Lead - Black Friday</h1>
              <p>APEX INVESTIMENTOS LTDA + EMBRACON</p>
            </div>
            <div class="content">
              <h2>Informações do Cliente</h2>
              
              <div class="field">
                <div class="label">Nome Completo:</div>
                <div class="value">${leadData.fullName}</div>
              </div>
              
              <div class="field">
                <div class="label">E-mail:</div>
                <div class="value">${leadData.email}</div>
              </div>
              
              <div class="field">
                <div class="label">Telefone:</div>
                <div class="value">${leadData.phone}</div>
              </div>
              
              <div class="field">
                <div class="label">CEP:</div>
                <div class="value">${leadData.cep}</div>
              </div>
              
              <div class="field">
                <div class="label">Bem de Interesse:</div>
                <div class="value">${leadData.interest === 'veiculo' ? '🚗 Veículo' : '🏠 Imóvel'}</div>
              </div>
              
              <div class="field">
                <div class="label">Renda Familiar:</div>
                <div class="value">${leadData.income}</div>
              </div>
            </div>
            <div class="footer">
              <p>Lead capturado via Landing Page Black Friday</p>
              <p>APEX INVESTIMENTOS LTDA em parceria com EMBRACON</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "APEX Lead <onboarding@resend.dev>",
        to: ["simulador@investapex.com.br"],
        subject: `🎯 Novo Lead Black Friday - ${leadData.fullName}`,
        html: emailHtml,
      }),
    });

    const result = await emailResponse.json();
    console.log("Email sent successfully:", result);

    return new Response(
      JSON.stringify({ success: true, data: result }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error sending email:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  }
};

serve(handler);

