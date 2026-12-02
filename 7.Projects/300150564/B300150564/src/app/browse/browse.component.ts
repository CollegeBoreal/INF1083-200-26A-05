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

interface MaintenanceService {
  id: number
  name: string
  description: string
  targetKm: number
  completed: boolean
}

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
  styleUrls: ['./browse.component.scss'],
})
export class BrowseComponent implements OnInit {

  vehicle: Vehicle | null = null

  services: MaintenanceService[] = []

  serviceName = ''
  serviceDescription = ''
  serviceTargetKm = ''

  ngOnInit(): void {
    this.loadVehicle()
    this.loadServices()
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
      return 'No vehicle selected'
    }

    return `${this.vehicle.make} ${this.vehicle.model}`
  }

  get currentMileage(): number {
    return this.vehicle?.mileage ?? 0
  }

  // -----------------------------
  // MAINTENANCE
  // -----------------------------

  loadServices(): void {
    const saved = ApplicationSettings.getString(
      'carcare_maintenance',
      ''
    )

    if (saved) {
      try {
        this.services = JSON.parse(saved) as MaintenanceService[]
        return
      } catch {
        this.services = []
      }
    }

    // Initial maintenance data
    this.services = [
      {
        id: 1,
        name: 'Oil Change',
        description: 'Engine oil and filter replacement',
        targetKm: 30000,
        completed: false
      },
      {
        id: 2,
        name: 'Tire Rotation',
        description: 'Tire inspection and rotation',
        targetKm: 32000,
        completed: false
      },
      {
        id: 3,
        name: 'Brake Inspection',
        description: 'Brake pads and disc inspection',
        targetKm: 35000,
        completed: false
      },
      {
        id: 4,
        name: 'Battery Check',
        description: 'Battery health and voltage test',
        targetKm: 40000,
        completed: false
      },
      {
        id: 5,
        name: 'Air Filter',
        description: 'Engine air filter replacement',
        targetKm: 45000,
        completed: false
      }
    ]

    this.saveServices()
  }

  saveServices(): void {
    ApplicationSettings.setString(
      'carcare_maintenance',
      JSON.stringify(this.services)
    )
  }

  addService(): void {
    const targetKm = Number(this.serviceTargetKm)

    if (
      !this.serviceName.trim() ||
      !this.serviceDescription.trim() ||
      !Number.isFinite(targetKm) ||
      targetKm <= 0
    ) {
      alert('Please enter valid maintenance information.')
      return
    }

    const service: MaintenanceService = {
      id: Date.now(),
      name: this.serviceName.trim(),
      description: this.serviceDescription.trim(),
      targetKm,
      completed: false
    }

    this.services.push(service)

    this.services.sort(
      (a, b) => a.targetKm - b.targetKm
    )

    this.saveServices()
    this.resetForm()
  }

  deleteService(id: number): void {
    this.services = this.services.filter(
      service => service.id !== id
    )

    this.saveServices()
  }

  toggleCompleted(service: MaintenanceService): void {
    service.completed = !service.completed
    this.saveServices()
  }

  resetForm(): void {
    this.serviceName = ''
    this.serviceDescription = ''
    this.serviceTargetKm = ''
  }

  // -----------------------------
  // DYNAMIC STATUS
  // -----------------------------

  getServiceStatus(service: MaintenanceService): string {
    if (service.completed) {
      return 'COMPLETED'
    }

    if (service.targetKm < this.currentMileage) {
      return 'OVERDUE'
    }

    if (service.targetKm - this.currentMileage <= 2000) {
      return 'UPCOMING'
    }

    return 'PENDING'
  }

  getRemainingKm(service: MaintenanceService): number {
    return Math.max(
      service.targetKm - this.currentMileage,
      0
    )
  }

  // -----------------------------
  // NEXT SERVICE
  // -----------------------------

  get nextService(): MaintenanceService | null {
    const upcoming = this.services
      .filter(service =>
        !service.completed &&
        service.targetKm >= this.currentMileage
      )
      .sort(
        (a, b) => a.targetKm - b.targetKm
      )

    return upcoming.length > 0
      ? upcoming[0]
      : null
  }

  get remainingKm(): number {
    if (!this.nextService) {
      return 0
    }

    return this.getRemainingKm(this.nextService)
  }

  // -----------------------------
  // STATISTICS
  // -----------------------------

  get completedCount(): number {
    return this.services.filter(
      service => service.completed
    ).length
  }

  get pendingCount(): number {
    return this.services.filter(
      service => !service.completed
    ).length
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