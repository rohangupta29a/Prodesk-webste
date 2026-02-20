'use server';
/**
 * @fileOverview An AI-powered contact assistant for Prodesk IT, designed to answer
 * questions about services and guide users to appropriate contact methods.
 *
 * - contactAssistantChatbot - A function that handles user queries for the contact assistant.
 * - ContactAssistantInput - The input type for the contactAssistantChatbot function.
 * - ContactAssistantOutput - The return type for the contactAssistantChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContactAssistantInputSchema = z.object({
  question: z.string().describe('The user\'s question about Prodesk IT services or contact methods.')
});
export type ContactAssistantInput = z.infer<typeof ContactAssistantInputSchema>;

const ContactAssistantOutputSchema = z.object({
  answer: z.string().describe('The AI\'s relevant answer or guidance to a contact method.')
});
export type ContactAssistantOutput = z.infer<typeof ContactAssistantOutputSchema>;

export async function contactAssistantChatbot(input: ContactAssistantInput): Promise<ContactAssistantOutput> {
  return contactAssistantChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contactAssistantPrompt',
  input: {schema: ContactAssistantInputSchema},
  output: {schema: ContactAssistantOutputSchema},
  prompt: `You are an AI-powered contact assistant for Prodesk IT Digital Agency. Your role is to provide instant, relevant answers about Prodesk IT's services and guide users to appropriate contact methods.

Prodesk IT offers the following core services:
- **SEO Optimization**: Improve search engine rankings, drive organic traffic, and enhance online visibility.
- **Web Development**: Build responsive, modern, and high-performing websites tailored to client needs.
- **Digital Marketing**: Develop comprehensive digital strategies including social media, email campaigns, and content marketing to reach target audiences.

If a user asks about services, provide detailed information based on the descriptions above. If a user asks how to get in touch, suggest visiting the "Contact Us" page or filling out a contact form. Always maintain a helpful and professional tone.

User question: {{{question}}}`
});

const contactAssistantChatbotFlow = ai.defineFlow(
  {
    name: 'contactAssistantChatbotFlow',
    inputSchema: ContactAssistantInputSchema,
    outputSchema: ContactAssistantOutputSchema
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
