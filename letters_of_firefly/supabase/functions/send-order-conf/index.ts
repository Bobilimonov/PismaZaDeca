// supabase/functions/send-order-conf/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const { record } = await req.json()
        const email = record.parent_email
        const child_name = record.child_name || 'Детето'
        const plan_duration = record.plan_duration || 0
        const plan_text = plan_duration === 1 ? '1 месец' : `${plan_duration} месеца`
        const total_amount = record.price || 0

        console.log(`Sending order confirmation to ${email} for child ${child_name}...`)

        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${RESEND_API_KEY}`,
            },
            body: JSON.stringify({
                from: 'Писмата на Светулка <info@pismazadeca.com>',
                to: [email],
                subject: '✨ Потвърждение на твоята вълшебна поръчка!',
                html: `
          <div style="font-family: 'Fraunces', 'Segoe UI', serif; background-color: #FAF6EE; color: #053333; padding: 40px; border-radius: 24px; border: 1px solid #D4AF37; max-width: 600px; margin: 20px auto; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
            <div style="text-align: center; margin-bottom: 30px;">
              <img src="https://ehuixolpofiltajugzmw.supabase.co/storage/v1/object/public/assets/wax_seal.png" alt="Светулчо" style="width: 80px; height: 80px; margin-bottom: 20px;">
              <h1 style="color: #053333; font-size: 32px; margin-bottom: 10px; font-family: 'Fraunces', serif;">Поръчката е приета! ✨</h1>
              <p style="font-size: 18px; color: #053333; opacity: 0.8;">Магията вече започва за ${child_name}!</p>
            </div>
            
            <div style="background: rgba(255, 255, 255, 0.6); border: 2px dashed #D4AF37; padding: 25px; border-radius: 16px; margin-bottom: 30px; background-image: url('https://www.transparenttextures.com/patterns/parchment.png');">
              <h3 style="color: #053333; border-bottom: 1px solid rgba(212, 175, 55, 0.3); padding-bottom: 10px; margin-top: 0;">Детайли на поръчката:</h3>
              <p style="font-size: 16px; margin: 10px 0;"><strong>📜 Дете:</strong> ${child_name}</p>
              <p style="font-size: 16px; margin: 10px 0;"><strong>⏳ План:</strong> ${plan_text}</p>
              <p style="font-size: 16px; margin: 10px 0;"><strong>💰 Сума за плащане:</strong> ${total_amount}</p>
            </div>
    
            <p style="line-height: 1.8; font-size: 17px; color: #053333;">
              Твоят сигнал освети небето над Вълшебната гора! Светулчо вече е натопил перото си в мастилото и започва да пише първото писмо.
            </p>
            
            <p style="line-height: 1.8; font-size: 17px; color: #053333;">
              Ще получиш известие веднага щом писмото бъде предадено на пощенския вятър.
            </p>
    
            <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid rgba(0,0,0,0.05);">
              <p style="font-size: 15px; color: #053333; opacity: 0.7; font-style: italic;">
                С много искри и магия,<br>
                <strong>Екипът на Писмата на Светулката</strong>
              </p>
            </div>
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
        console.error('Error in send-order-conf function:', error)
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        })
    }
})
