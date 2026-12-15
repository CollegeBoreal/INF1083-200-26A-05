import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class LanguageService {

    private dictionary: Record<string, string> = {

        'ql': 'quel',
        'qls': 'quels',
        'qlle': 'quelle',
        'esq': 'est ce que',
        'pq': 'pourquoi',
        'pk': 'pourquoi',
        'cmnt': 'comment',
        'cmt': 'comment',
        'tjrs': 'toujours',
        'bcp': 'beaucoup',
        'prblm': 'probleme',
        'svp': 'sil te plait',
        'cbn': 'cest bon',
        'vasy': 'vas y',

        // PROGRAMMING

        'language': 'langage',
        'programmmtion': 'programmation',
        'programmtion': 'programmation',
        'programation': 'programmation',
        'developpeur': 'developpeur',
        'dev': 'developpeur',
        'pyhton': 'python',
        'pyton': 'python',
        'javscript': 'javascript',
        'javascrip': 'javascript',

        // MEMORY

        'aime': 'preference',
        'prefere': 'preference',
        'preferee': 'preference',
        'preferences': 'preference',
        'souvenir': 'memoire',
        'souviens': 'memoire',

        // FOOD

        'plats': 'recette',
        'plat': 'recette',
        'recettes': 'recette',
        'cuisine': 'recette',
        'cuisiner': 'recette',
        'preparer': 'recette'

    };

    normalize(text: string): string {

        return text

            .toLowerCase()

            .normalize('NFD')

            .replace(/[\u0300-\u036f]/g, '')

            .replace(/[^a-z0-9\u0600-\u06FF\s]/g, ' ')

            .split(/\s+/)

            .filter(Boolean)

            .map(word =>
                this.dictionary[word] || word
            )

            .join(' ')

            .trim();

    }

}