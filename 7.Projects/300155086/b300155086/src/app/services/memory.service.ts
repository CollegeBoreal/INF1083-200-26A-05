import { Injectable, signal, inject } from '@angular/core';

import { LanguageService } from './language.service';

import { ApplicationSettings } from '@nativescript/core';

export interface AuraMemory {

    id: string;

    content: string;

    category: string;

    date: string;

}

@Injectable({
    providedIn: 'root'
})
export class MemoryService {
    private language = inject(LanguageService);
    private storageKey = 'aura_long_term_memory';
    enabled = signal(
        ApplicationSettings.getBoolean(
            'aura_memory_enabled',
            true
        )
    );

    toggleMemory(): void {

        const enabled = !this.enabled();

        this.enabled.set(enabled);

        ApplicationSettings.setBoolean(
            'aura_memory_enabled',
            enabled
        );

    }
    memories = signal<AuraMemory[]>([]);

    constructor() {

        this.loadMemories();

    }

    // LOAD MEMORY

    private loadMemories(): void {

        try {

            const saved = ApplicationSettings.getString(
                this.storageKey,
                '[]'
            );

            const data = JSON.parse(saved);

            this.memories.set(
                Array.isArray(data) ? data : []
            );

        } catch {

            this.memories.set([]);

        }

    }

    // SAVE MEMORY

    private saveMemories(): void {

        ApplicationSettings.setString(
            this.storageKey,
            JSON.stringify(this.memories())
        );

    }

    // ADD MEMORY

    remember(
        content: string,
        category: string = 'general'
    ): void {
        if (!this.enabled()) return;
        const text = content.trim();

        if (!text) return;

        const exists = this.memories().some(
            memory =>
                memory.content.toLowerCase() ===
                text.toLowerCase()
        );

        if (exists) return;

        const memory: AuraMemory = {

            id: Date.now().toString() +
                Math.random().toString(36).slice(2, 8),

            content: text.slice(0, 1000),

            category: category,

            date: new Date().toISOString()

        };

        this.memories.update(
            current => [...current, memory].slice(-100)
        );

        this.saveMemories();

    }

    // REMOVE MEMORY

    forget(id: string): void {

        this.memories.update(
            current => current.filter(
                memory => memory.id !== id
            )
        );

        this.saveMemories();

    }

    // GET MEMORY CONTEXT

    getContext(query: string = ''): string {
        if (!this.enabled()) return '';

        const keywords = this.getKeywords(query);

        const ranked = this.memories().map(memory => {

            const memoryWords = this.getKeywords(
                memory.content
            );

            let score = 0;

            for (const keyword of keywords) {

                if (memoryWords.includes(keyword)) {

                    score += 3;

                }

            }

            return {
                memory,
                score
            };

        });

        return ranked

            .filter(item => item.score > 0)

            .sort((a, b) =>
                b.score - a.score ||
                b.memory.date.localeCompare(a.memory.date)
            )

            .slice(0, 8)

            .map(item =>
                `[${item.memory.category}] ` +
                `[${item.memory.date}] ` +
                item.memory.content
            )

            .join('\n')

            .slice(0, 2500);

    }

    // CLEAR ALL MEMORIES

    clearMemory(): void {

        this.memories.set([]);

        ApplicationSettings.remove(
            this.storageKey
        );

    }
    private getKeywords(text: string): string[] {

        const ignoredWords = [

            'les', 'des', 'une', 'avec',
            'dans', 'pour', 'que', 'qui',
            'mon', 'mes', 'moi', 'est',
            'quel', 'quelle', 'quels',
            'quelles', 'comment', 'donne',
            'redonne', 'tantot', 'avant',
            'the', 'and', 'what', 'with',
            'give', 'about'

        ];

        const aliases: Record<string, string> = {

            plats: 'recette',
            plat: 'recette',
            recettes: 'recette',
            cuisiner: 'recette',
            cuisine: 'recette',
            preparer: 'recette',

            programmation: 'code',
            programmer: 'code',
            codes: 'code',

            prefere: 'preference',
            preferee: 'preference',
            preferences: 'preference'

        };

        const words = this.language.normalize(text)

            .toLowerCase()

            .normalize('NFD')

            .replace(/[\u0300-\u036f]/g, '')

            .replace(/[^a-z0-9\s]/g, ' ')

            .split(/\s+/)

            .filter(word =>
                word.length >= 3 &&
                !ignoredWords.includes(word)
            )

            .map(word => aliases[word] || word);

        return [...new Set(words)];

    }
}