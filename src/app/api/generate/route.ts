import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { productName, pricingTier, keyUseCases, demoFormat, salesTeamStructure } = await req.json();
    if (!productName?.trim()) {
      return NextResponse.json({ error: "Product name is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert SaaS sales strategist and form designer. Generate high-converting demo request forms with intelligent qualification questions and progressive disclosure logic.`,
        },
        {
          role: "user",
          content: `Generate a complete high-converting demo request form strategy for:

**Product Name:** ${productName}
**Pricing Tier:** ${pricingTier || "SMB"}
**Key Use Cases:** ${keyUseCases || "Not specified"}
**Demo Format:** ${demoFormat || "Live"}
**Sales Team Structure:** ${salesTeamStructure || "Small sales team"}

Generate a comprehensive demo request form strategy including:

## Demo Request Form Strategy

### Form Section 1: Basic Info (shown immediately)
- Field labels and placeholder text for name, email, company
- Progressive disclosure: what to show first

### Form Section 2: Company Details (revealed after basic info)
- Questions about company size, industry, current tools
- Field labels and placeholder text

### Estimated Demo Time Display
- Copy for showing expected demo duration
- Confidence-building language

### Confirmation Page Copy
- Headline and body text after form submission
- What to set expectations for the demo

### Automatic Calendar Invite Trigger Copy
- Email subject line
- Calendar invite title and description
- Reminder email copy

## Qualification Questions Framework
- Tiered questions based on ${pricingTier || "SMB"} tier
- What information to collect for sales qualification
- Red flag questions to identify poor fit

## Progressive Disclosure Logic
- Which fields to show first, second, third
- Why this order maximizes conversion
- Mobile vs desktop considerations

Format everything clearly with ### headers.`,
        },
      ],
      max_tokens: 1400,
      temperature: 0.8,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed." }, { status: 500 });
  }
}
