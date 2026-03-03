<?php

namespace App\Http\Controllers;

use Illuminate\Http\Client\Response;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ChatbotController extends Controller
{
    public function message(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'message' => ['required', 'string', 'max:600'],
        ]);

        $apiKey = config('services.openai.api_key');
        $baseUrl = rtrim(config('services.openai.base_url', 'https://api.openai.com/v1'), '/');
        $model = config('services.openai.model', 'gpt-4o-mini');
        $systemPrompt = config('services.openai.system_prompt', 'You are PolanchBot for John Lloyd Olipani\'s portfolio website. Be concise, friendly, and only answer about his profile, skills, projects, work experience, education, contact, and resume.');

        if (empty($apiKey)) {
            return response()->json([
                'message' => 'AI chatbot is not configured.',
            ], 503);
        }

        try {
            /** @var Response $response */
            $response = Http::withToken($apiKey)
                ->timeout(60)
                ->post($baseUrl . '/chat/completions', [
                    'model' => $model,
                    'messages' => [
                        [
                            'role' => 'system',
                            'content' => $systemPrompt,
                        ],
                        [
                            'role' => 'user',
                            'content' => $validated['message'],
                        ],
                    ],
                    'temperature' => 0.5,
                    'max_tokens' => 220,
                ]);

            if ($response->failed()) {
                Log::warning('Chatbot API request failed', [
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);

                return response()->json([
                    'message' => 'Unable to reach AI service right now.',
                ], 502);
            }

            $reply = trim((string) data_get($response->json(), 'choices.0.message.content', ''));

            if ($reply === '') {
                return response()->json([
                    'message' => 'AI response was empty.',
                ], 502);
            }

            return response()->json([
                'reply' => $reply,
            ]);
        } catch (\Throwable $exception) {
            Log::error('Chatbot API exception', [
                'error' => $exception->getMessage(),
            ]);

            return response()->json([
                'message' => 'Chatbot is temporarily unavailable.',
            ], 500);
        }
    }
}
