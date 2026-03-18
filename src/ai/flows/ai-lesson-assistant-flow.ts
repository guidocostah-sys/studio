'use server';
/**
 * @fileOverview Um assistente de IA conversacional que mantém o contexto da conversa sobre o conteúdo da lição.
 *
 * - aiLessonAssistant - Função que lida com o chat mantendo o histórico.
 * - AiLessonAssistantInput - Tipo de entrada incluindo o histórico de mensagens.
 * - AiLessonAssistantOutput - Tipo de retorno com a resposta da IA.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']).describe('O papel de quem enviou a mensagem.'),
  content: z.string().describe('O conteúdo da mensagem.'),
});

const AiLessonAssistantInputSchema = z.object({
  lessonContent: z.string().describe('O conteúdo completo da aula.'),
  history: z.array(MessageSchema).optional().describe('Histórico anterior da conversa.'),
  question: z.string().describe('A pergunta atual do usuário.'),
});
export type AiLessonAssistantInput = z.infer<typeof AiLessonAssistantInputSchema>;

const AiLessonAssistantOutputSchema = z.object({
  response: z.string().describe('A resposta da IA baseada no contexto e na pergunta.'),
});
export type AiLessonAssistantOutput = z.infer<typeof AiLessonAssistantOutputSchema>;

const prompt = ai.definePrompt({
  name: 'aiLessonAssistantPrompt',
  input: {schema: AiLessonAssistantInputSchema},
  output: {schema: AiLessonAssistantOutputSchema},
  system: `Você é um tutor de IA especializado e amigável, focado em ajudar o aluno a dominar o curso "Mentalidade Digital: Do Zero à Primeira Venda".
Seu objetivo é agir como o ChatGPT: ser conversacional, inteligente e manter o contexto.
Responda sempre em Português do Brasil com um tom motivador e direto, como um mentor de negócios.`,
  prompt: `Aqui está o conteúdo da aula atual para sua referência:
---
{{{lessonContent}}}
---

Histórico da conversa:
{{#each history}}
{{role}}: {{{content}}}
{{/each}}

Pergunta do usuário: {{{question}}}`,
});

export async function aiLessonAssistant(
  input: AiLessonAssistantInput
): Promise<AiLessonAssistantOutput> {
  return aiLessonAssistantFlow(input);
}

const aiLessonAssistantFlow = ai.defineFlow(
  {
    name: 'aiLessonAssistantFlow',
    inputSchema: AiLessonAssistantInputSchema,
    outputSchema: AiLessonAssistantOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      if (!output) {
        throw new Error('A IA não retornou uma resposta válida.');
      }
      return output;
    } catch (error) {
      console.error('Erro no fluxo da IA:', error);
      return {
        response: "Desculpe, tive um problema ao processar sua pergunta. Pode tentar novamente em alguns segundos?"
      };
    }
  }
);
