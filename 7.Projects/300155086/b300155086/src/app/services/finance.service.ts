import {
  Injectable,
  signal,
  computed
} from '@angular/core';

import { ApplicationSettings } from '@nativescript/core';

import {
  Transaction,
  TransactionType
} from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})

export class FinanceService {

  private storageKey = 'aura_transactions';

  transactions = signal<Transaction[]>(
    this.loadTransactions()
  );

  // TOTAL INCOME

  income = computed(() => {

    return this.transactions()
      .filter(t => t.type === 'income')
      .reduce((total, t) => total + t.amount, 0);

  });

  // TOTAL EXPENSES

  expenses = computed(() => {

    return this.transactions()
      .filter(t => t.type === 'expense')
      .reduce((total, t) => total + t.amount, 0);

  });

  // CURRENT BALANCE

  balance = computed(() => {

    return this.income() - this.expenses();

  });

  // ADD TRANSACTION

  addTransaction(
    title: string,
    amount: number,
    type: TransactionType,
    category: string
  ): boolean {

    if (!title.trim()) return false;

    if (!Number.isFinite(amount) || amount <= 0) {
      return false;
    }

    const transaction: Transaction = {

      id: Date.now().toString() +
          Math.random().toString(36).slice(2, 8),

      title: title.trim(),

      amount: Math.round(amount * 100) / 100,

      type: type,

      category: category,

      date: new Date().toISOString()

    };

    this.transactions.update(items => [

      transaction,
      ...items

    ]);

    this.saveTransactions();

    return true;

  }

  // DELETE TRANSACTION

  deleteTransaction(id: string): void {

    this.transactions.update(items =>

      items.filter(t => t.id !== id)

    );

    this.saveTransactions();

  }

  // SAVE DATA

  private saveTransactions(): void {

    ApplicationSettings.setString(

      this.storageKey,

      JSON.stringify(this.transactions())

    );

  }

  // LOAD DATA

  private loadTransactions(): Transaction[] {

    try {

      const data = ApplicationSettings.getString(
        this.storageKey,
        '[]'
      );

      const parsed = JSON.parse(data);

      return Array.isArray(parsed) ? parsed : [];

    } catch {

      return [];

    }

  }

}