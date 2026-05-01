// supabase/functions/send-welcome/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { record } = await req.json()
    const email = record.email
    const full_name = record.raw_user_meta_data?.full_name || 'Приятелю'

    console.log(`Sending welcome email to ${email}...`)

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Letters of Firefly <onboarding@resend.dev>',
        to: [email],
        subject: '✨ Добре дошли в магическия свят на Светулчо!',
        html: `
          <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #050b1a; color: #f8f5f0; padding: 40px; border-radius: 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #FFD700; font-size: 28px; margin-bottom: 10px;">Здравей, ${full_name}! ✨</h1>
              <p style="font-size: 18px; color: #fdfcf0; opacity: 0.9;">Твоите приключения в Светулково започват сега!</p>
            </div>
            
            <div style="background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 215, 0, 0.2); padding: 25px; border-radius: 15px; margin-bottom: 30px;">
              <p style="line-height: 1.6; font-size: 16px;">
                Много се радваме, че се присъедини към нашето голямо семейство. Светулчо и всички негови приятели от Вълшебната гора вече те очакват!
              </p>
              <p style="line-height: 1.6; font-size: 16px;">
                С твоя профил вече можеш да управляваш своите магически абонаменти и да следиш кога следващото писмо ще полети към теб.
              </p>
            </div>

            <div style="text-align: center;">
              <a href="https://letters-of-firefly.com/profile.html" 
                 style="background-color: #FFD700; color: #050b1a; padding: 15px 30px; border-radius: 10px; text-decoration: none; font-weight: bold; display: inline-block;">
                Към твоя профил
              </a>
            </div>

            <hr style="border: 0; border-top: 1px solid rgba(255, 255, 255, 0.1); margin: 30px 0;">
            
            <p style="font-size: 14px; text-align: center; color: #94a3b8;">
              Ако имаш въпроси, просто ни отговори на този имейл. <br>
              С много искри и магия, <br>
              <strong>Екипът на Писмата на Светулката</strong>
            </p>
          </div>
        `,
      }),
    })

    const data = await res.json()
    console.log('Resend response:', data)

    return new Response(JSON.stringify(data), {
      status: data.error ? 400 : 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Error in send-welcome function:', error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
