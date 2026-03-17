'use server';
/**
 * @fileOverview An AI assistant that provides summaries or answers questions about lesson content.
 *
 * - aiLessonAssistant - A function that handles requests for lesson summaries or answers questions.
 * - AiLessonAssistantInput - The input type for the aiLessonAssistant function.
 * - AiLessonAssistantOutput - The return type for the aiLessonAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiLessonAssistantInputSchema = z.object({
  lessonContent: z.string().describe('The full content of the lesson.'),
  question: z
    .string()
    .optional()
    .describe(
      'An optional question asked by the user about the lesson content. If no question is provided, the AI should provide a summary.'
    ),
});
export type AiLessonAssistantInput = z.infer<typeof AiLessonAssistantInputSchema>;

const AiLessonAssistantOutputSchema = z.object({
  response: z
    .string()
    .describe(
      'Either a summary of the lesson content or an answer to the provided question, based on the lesson content.'
    ),
});
export type AiLessonAssistantOutput = z.infer<typeof AiLessonAssistantOutputSchema>;

export async function aiLessonAssistant(
  input: AiLessonAssistantInput
): Promise<AiLessonAssistantOutput> {
  return aiLessonAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiLessonAssistantPrompt',
  input: {schema: AiLessonAssistantInputSchema},
  output: {schema: AiLessonAssistantOutputSchema},
  prompt: `You are an AI assistant designed to help students understand their lesson content.

Here is the lesson content:
---
{{{lessonContent}}}
---

{{#if question}}
Based on the lesson content above, please answer the following question clearly and concisely:
Question: {{{question}}}
{{else}}
Please provide a concise summary of the lesson content above.
{{/if}}

Please ensure your response is based solely on the provided lesson content.`,
});

const aiLessonAssistantFlow = ai.defineFlow(
  {
    name: 'aiLessonAssistantFlow',
    inputSchema: AiLessonAssistantInputSchema,
    outputSchema: AiLessonAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
