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

@Component({
  standalone: false,
  selector: 'Featured',
  templateUrl: './featured.component.html',
  styleUrls: ['./featured.component.scss'],
})
export class FeaturedComponent implements OnInit {

  vehicles: Vehicle[] = []

  make = ''
  model = ''
  year = ''
  mileage = ''

  editingId: number | null = null

  ngOnInit(): void {
    this.loadVehicles()
  }

  // -----------------------------
  // LOAD VEHICLES
  // -----------------------------

  loadVehicles(): void {

    const saved = ApplicationSettings.getString(
      'carcare_vehicles',
      '__NOT_INITIALIZED__'
    )

    // First application launch only
    if (saved === '__NOT_INITIALIZED__') {

      this.vehicles = [
        {
          id: Date.now(),
          make: 'Porsche',
          model: 'Macan',
          year: 2024,
          mileage: 28450
        }
      ]

      this.saveVehicles()
      return
    }

    try {
      this.vehicles = JSON.parse(saved) as Vehicle[]
    } catch {
      this.vehicles = []
    }
  }

  // -----------------------------
  // ADD / UPDATE
  // -----------------------------

  addOrUpdateVehicle(): void {

    const vehicleYear = Number(this.year)
    const vehicleMileage = Number(this.mileage)

    if (
      !this.make.trim() ||
      !this.model.trim() ||
      !Number.isFinite(vehicleYear) ||
      vehicleYear < 1900 ||
      !Number.isFinite(vehicleMileage) ||
      vehicleMileage < 0
    ) {
      alert('Please enter valid vehicle information.')
      return
    }

    if (this.editingId !== null) {

      const vehicle = this.vehicles.find(
        item => item.id === this.editingId
      )

      if (vehicle) {
        vehicle.make = this.make.trim()
        vehicle.model = this.model.trim()
        vehicle.year = vehicleYear
        vehicle.mileage = vehicleMileage
      }

    } else {

      const vehicle: Vehicle = {
        id: Date.now(),
        make: this.make.trim(),
        model: this.model.trim(),
        year: vehicleYear,
        mileage: vehicleMileage
      }

      // Newest vehicle becomes the active vehicle
      this.vehicles.unshift(vehicle)
    }

    this.saveVehicles()
    this.resetForm()
  }

  // -----------------------------
  // EDIT
  // -----------------------------

  editVehicle(vehicle: Vehicle): void {

    this.editingId = vehicle.id

    this.make = vehicle.make
    this.model = vehicle.model
    this.year = vehicle.year.toString()
    this.mileage = vehicle.mileage.toString()
  }

  // -----------------------------
  // DELETE
  // -----------------------------

  deleteVehicle(id: number): void {

    this.vehicles = this.vehicles.filter(
      vehicle => vehicle.id !== id
    )

    this.saveVehicles()

    if (this.editingId === id) {
      this.resetForm()
    }
  }

  // -----------------------------
  // STORAGE
  // -----------------------------

  saveVehicles(): void {

    ApplicationSettings.setString(
      'carcare_vehicles',
      JSON.stringify(this.vehicles)
    )
  }

  // -----------------------------
  // FORM
  // -----------------------------

  resetForm(): void {

    this.make = ''
    this.model = ''
    this.year = ''
    this.mileage = ''

    this.editingId = null
  }

  // -----------------------------
  // INFORMATION
  // -----------------------------

  get vehicleCount(): number {
    return this.vehicles.length
  }

  get totalMileage(): number {

    return this.vehicles.reduce(
      (total, vehicle) =>
        total + Number(vehicle.mileage),
      0
    )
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