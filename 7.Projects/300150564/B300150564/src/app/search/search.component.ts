import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import {
  Application,
  ApplicationSettings
} from '@nativescript/core'

interface Expense {
  id: number
  title: string
  category: string
  amount: number
  date: string
}

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
})
export class SearchComponent implements OnInit {

  expenses: Expense[] = []

  title = ''
  amount = ''

  categories = [
    'Fuel',
    'Maintenance',
    'Insurance',
    'Repairs',
    'Parking',
    'Car Wash',
    'Other'
  ]

  selectedCategoryIndex = 0

  ngOnInit(): void {
    this.loadExpenses()
  }

  loadExpenses(): void {
    const saved = ApplicationSettings.getString(
      'carcare_expenses',
      '[]'
    )

    try {
      this.expenses = JSON.parse(saved) as Expense[]
    } catch {
      this.expenses = []
    }
  }

  get selectedCategory(): string {
    return this.categories[this.selectedCategoryIndex] ?? 'Fuel'
  }

  addExpense(): void {
    const expenseAmount = Number(this.amount)

    if (
      !this.title.trim() ||
      !this.amount.trim() ||
      !Number.isFinite(expenseAmount) ||
      expenseAmount <= 0
    ) {
      alert('Please enter a valid description and amount.')
      return
    }

    const expense: Expense = {
      id: Date.now(),
      title: this.title.trim(),
      category: this.selectedCategory,
      amount: expenseAmount,
      date: new Date().toISOString()
    }

    this.expenses.unshift(expense)

    this.saveExpenses()
    this.resetForm()
  }

  deleteExpense(id: number): void {
    this.expenses = this.expenses.filter(
      expense => expense.id !== id
    )

    this.saveExpenses()
  }

  saveExpenses(): void {
    ApplicationSettings.setString(
      'carcare_expenses',
      JSON.stringify(this.expenses)
    )
  }

  resetForm(): void {
    this.title = ''
    this.amount = ''
    this.selectedCategoryIndex = 0
  }

  get totalExpenses(): number {
    return this.expenses.reduce(
      (total, expense) =>
        total + Number(expense.amount),
      0
    )
  }

  get expenseCount(): number {
    return this.expenses.length
  }

  get averageExpense(): number {
    if (this.expenses.length === 0) {
      return 0
    }

    return this.totalExpenses / this.expenses.length
  }

  get highestExpense(): number {
    if (this.expenses.length === 0) {
      return 0
    }

    return Math.max(
      ...this.expenses.map(
        expense => Number(expense.amount)
      )
    )
  }

  formatDate(date: string): string {
    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return date
    }

    return parsedDate.toLocaleDateString()
  }

  onDrawerButtonTap(): void {
    const sideDrawer =
      <RadSideDrawer>Application.getRootView()

    sideDrawer.showDrawer()
  }
}