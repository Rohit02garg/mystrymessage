import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const prompt =
      "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be seperated by ' || '. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensative topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started? || If you couldhave dinner with any historical figure, who would it be? || What's a simple thing that always makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment.Keep the response concise. Generate exactly three short questions";

    const result = streamText({
      model: openai('gpt-4o'),
      prompt,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Unexpected error:', error);
    return Response.json(
      { error: 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
