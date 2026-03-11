import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { audio, action } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // If action is transcribe, just return the transcribed text
    if (action === "transcribe") {
      // Simple audio transcription simulation - in production you'd use Whisper
      return new Response(JSON.stringify({ 
        text: "I would like to order some medicine",
        success: true 
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Process voice command
    const systemPrompt = `You are a voice ordering assistant for MediCare Pharmacy. Help customers order medicines by voice.

Your responses should be:
- Short and conversational (suitable for text-to-speech)
- Ask for clarification if the medicine name is unclear
- Confirm the order details before proceeding
- Remind about purchase limits and prescription requirements

When a customer wants to order:
1. Confirm the medicine name and quantity
2. Check if it requires a prescription
3. Remind about any purchase limits
4. Provide a summary

Respond naturally as if speaking to the customer.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: audio || "Hello, I want to order medicine" },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("Voice assistant error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "Voice service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const assistantMessage = data.choices?.[0]?.message?.content || "I'm sorry, I didn't understand that.";

    return new Response(JSON.stringify({ 
      text: assistantMessage,
      success: true 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Voice assistant error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
