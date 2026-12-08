import { Injectable, signal } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';

export interface ArchivedMessage {

    id: string;
    role: 'user' | 'assistant';
    content: string;
    date: string;

}

export interface AuraConversation {

    id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
    messages: ArchivedMessage[];

}

@Injectable({
    providedIn: 'root'
})
export class ArchiveService {

    private storageKey = 'aura_conversation_archive';

    conversations = signal<AuraConversation[]>([]);

    constructor() {

        this.loadArchive();

    }

    // LOAD ARCHIVE

    private loadArchive(): void {

        try {

            const saved = ApplicationSettings.getString(
                this.storageKey,
                '[]'
            );

            const data = JSON.parse(saved);

            this.conversations.set(
                Array.isArray(data) ? data : []
            );

        } catch {

            this.conversations.set([]);

        }

    }

    // SAVE ARCHIVE

    private saveArchive(): void {

        ApplicationSettings.setString(
            this.storageKey,
            JSON.stringify(this.conversations())
        );

    }

    // ARCHIVE CONVERSATION

    archiveConversation(
        messages: ArchivedMessage[]
    ): void {

        if (!messages.length) return;

        const firstUserMessage = messages.find(
            message => message.role === 'user'
        );

        if (!firstUserMessage) return;

        const existing = this.conversations().find(
            conversation =>
                conversation.messages[0]?.id === messages[0].id
        );

        const title = firstUserMessage.content
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 50);

        const conversation: AuraConversation = {

            id: existing?.id ||
                Date.now().toString() +
                Math.random().toString(36).slice(2, 8),

            title: existing?.title ||
                title || 'New conversation',

            createdAt: existing?.createdAt ||
                messages[0].date,

            updatedAt: new Date().toISOString(),

            messages: messages.map(
                message => ({ ...message })
            )

        };

        this.conversations.update(current => [

            conversation,

            ...current.filter(
                item => item.id !== conversation.id
            )

        ].slice(0, 100));

        this.saveArchive();

    }
    // FIND CONVERSATION

    getConversation(
        id: string
    ): AuraConversation | undefined {

        return this.conversations().find(
            conversation => conversation.id === id
        );

    }

    // SEARCH CONVERSATIONS

    search(query: string): AuraConversation[] {

        const text = query.trim().toLowerCase();

        if (!text) {
            return this.conversations();
        }

        return this.conversations().filter(
            conversation =>

                conversation.title.toLowerCase()
                    .includes(text) ||

                conversation.messages.some(
                    message =>
                        message.content.toLowerCase()
                            .includes(text)
                )

        );

    }

    // RENAME CONVERSATION

    renameConversation(id: string, title: string): void {

        const name = title.trim();

        if (!name) return;

        this.conversations.update(current =>
            current.map(conversation =>
                conversation.id === id
                    ? { ...conversation, title: name }
                    : conversation
            )
        );

        this.saveArchive();

    }

    // DELETE CONVERSATION

    deleteConversation(id: string): void {

        this.conversations.update(
            current => current.filter(
                conversation => conversation.id !== id
            )
        );

        this.saveArchive();

    }

    // CLEAR ARCHIVE

    clearArchive(): void {

        this.conversations.set([]);

        ApplicationSettings.remove(
            this.storageKey
        );

    }

}