import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import {
  Application,
  ApplicationSettings
} from '@nativescript/core'

interface Vehicle {
  id: number
  make: string
  model: string
  year: number
  mileage: number
}

interface Expense {
  id: number
  title: string
  category: string
  amount: number
  date: string
}

interface MaintenanceService {
  id: number
  name: string
  description: string
  targetKm: number
  completed: boolean
}

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {

  vehicle: Vehicle | null = null
  expenses: Expense[] = []
  services: MaintenanceService[] = []

  ngOnInit(): void {
    this.loadData()
  }

  // -----------------------------
  // LOAD ALL DATA
  // -----------------------------

  loadData(): void {
    this.loadVehicle()
    this.loadExpenses()
    this.loadMaintenance()
  }

  // -----------------------------
  // VEHICLE
  // -----------------------------

  loadVehicle(): void {
    const saved = ApplicationSettings.getString(
      'carcare_vehicles',
      ''
    )

    if (!saved) {
      this.vehicle = null
      return
    }

    try {
      const vehicles = JSON.parse(saved) as Vehicle[]

      this.vehicle =
        vehicles.length > 0
          ? vehicles[0]
          : null
    } catch {
      this.vehicle = null
    }
  }

  get vehicleName(): string {
    if (!this.vehicle) {
      return 'No vehicle'
    }

    return `${this.vehicle.make} ${this.vehicle.model}`
  }

  get vehicleYear(): number {
    return this.vehicle?.year ?? 0
  }

  get mileage(): number {
    return this.vehicle?.mileage ?? 0
  }

  // -----------------------------
  // EXPENSES
  // -----------------------------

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

  get totalExpenses(): number {
    return this.expenses.reduce(
      (total, expense) =>
        total + Number(expense.amount),
      0
    )
  }

  get lastExpense(): string {
    if (this.expenses.length === 0) {
      return 'No expenses recorded'
    }

    const expense = this.expenses[0]

    return `${expense.title} - $${Number(expense.amount).toFixed(2)}`
  }

  // -----------------------------
  // MAINTENANCE
  // -----------------------------

  loadMaintenance(): void {
    const saved = ApplicationSettings.getString(
      'carcare_maintenance',
      '[]'
    )

    try {
      this.services =
        JSON.parse(saved) as MaintenanceService[]
    } catch {
      this.services = []
    }
  }

  get nextMaintenance(): MaintenanceService | null {
    const available = this.services
      .filter(service =>
        !service.completed &&
        service.targetKm >= this.mileage
      )
      .sort(
        (a, b) => a.targetKm - b.targetKm
      )

    return available.length > 0
      ? available[0]
      : null
  }

  get nextService(): string {
    return this.nextMaintenance?.name ??
      'No service scheduled'
  }

  get serviceDueKm(): number {
    return this.nextMaintenance?.targetKm ?? 0
  }

  get remainingKm(): number {
    if (!this.nextMaintenance) {
      return 0
    }

    return Math.max(
      this.nextMaintenance.targetKm - this.mileage,
      0
    )
  }

  // -----------------------------
  // VEHICLE HEALTH
  // -----------------------------

  get overdueServices(): number {
    return this.services.filter(
      service =>
        !service.completed &&
        service.targetKm < this.mileage
    ).length
  }

  get vehicleHealthScore(): number {
    let score = 100

    score -= this.overdueServices * 20

    const upcomingServices = this.services.filter(
      service =>
        !service.completed &&
        service.targetKm >= this.mileage &&
        service.targetKm - this.mileage <= 2000
    ).length

    score -= upcomingServices * 5

    return Math.max(score, 0)
  }

  get healthStatus(): string {
    if (this.vehicleHealthScore >= 90) {
      return 'Excellent'
    }

    if (this.vehicleHealthScore >= 70) {
      return 'Good'
    }

    if (this.vehicleHealthScore >= 50) {
      return 'Needs Attention'
    }

    return 'Maintenance Required'
  }

  // -----------------------------
  // NAVIGATION
  // -----------------------------

  onDrawerButtonTap(): void {
    const sideDrawer =
      <RadSideDrawer>Application.getRootView()

    sideDrawer.showDrawer()
  }
}