import { MAPBOX_TOKEN } from '../../config/mapbox.config';
import { TextField, ImageSource } from '@nativescript/core';
import { Component, NO_ERRORS_SCHEMA } from '@angular/core';

import {
  NativeScriptCommonModule,
  NativeScriptRouterModule,
  NativeScriptFormsModule,
  registerElement,
} from '@nativescript/angular';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

registerElement("Mapbox", () =>
  require("@nativescript-community/ui-mapbox").MapboxView
);

@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [
    NativeScriptCommonModule,
    NativeScriptRouterModule,
    NativeScriptFormsModule,
    ReactiveFormsModule,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})

export class HomeComponent {

  bookingForm: FormGroup;

  selectedCar = 'Economy';
  showConfirmation = false;
  price = 12;
  message = '';

  map: any;

 mapboxToken = MAPBOX_TOKEN;

  distance = '';
  duration = '';
distanceKm = 0;

economyPrice = 12;
comfortPrice = 19;
premiumPrice = 28;
pickupSuggestions: any[] = [];
destinationSuggestions: any[] = [];

pickupCoords: number[] = [];
destinationCoords: number[] = [];

searchTimer: any;

pickupSession = '';
destinationSession = '';
  constructor(private formBuilder: FormBuilder) {

    this.bookingForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      pickup: ['', Validators.required],
      destination: ['', Validators.required],
      carType: ['Economy'],
    });

  }

  // Mapbox initialization
  onMapReady(args: any) {

    this.map = args.map;

    console.log('Mapbox is ready');

  }
  createSession() {

    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'
        .replace(/[xy]/g, function(c) {

            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 3 | 8);

            return v.toString(16);

        });

}

searchAddress(args: any, field: string) {

    const input = args.object as TextField;
    const query = input.text || '';

    clearTimeout(this.searchTimer);

    if (field === 'pickup') {
        this.pickupSuggestions = [];
        this.pickupCoords = [];
    } else {
        this.destinationSuggestions = [];
        this.destinationCoords = [];
    }

    if (query.length < 3) {
        return;
    }

    this.searchTimer = setTimeout(async () => {

        try {

            if (field === 'pickup' && !this.pickupSession) {
                this.pickupSession = this.createSession();
            }

            if (field === 'destination' && !this.destinationSession) {
                this.destinationSession = this.createSession();
            }

            const session = field === 'pickup'
                ? this.pickupSession
                : this.destinationSession;

            const search = encodeURIComponent(query);

            const url = `https://api.mapbox.com/search/searchbox/v1/suggest?q=${search}&country=CA&proximity=-79.3832,43.6532&limit=5&session_token=${session}&access_token=${this.mapboxToken}`;

            const response = await fetch(url);
            const data = await response.json();

            if (!response.ok) {
                throw new Error('Search failed');
            }

            if (input.text !== query) {
                return;
            }

            if (field === 'pickup') {
                this.pickupSuggestions = data.suggestions || [];
            } else {
                this.destinationSuggestions = data.suggestions || [];
            }

        } catch (error) {

            console.log('Search error: ' + error);

        }

    }, 500);

}
async selectAddress(item: any, field: string) {

    clearTimeout(this.searchTimer);

    try {

        const session = field === 'pickup'
            ? this.pickupSession
            : this.destinationSession;

        const url = `https://api.mapbox.com/search/searchbox/v1/retrieve/${encodeURIComponent(item.mapbox_id)}?session_token=${session}&access_token=${this.mapboxToken}`;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok || !data.features?.length) {
            throw new Error('Location not found');
        }

        const coordinates = data.features[0].geometry.coordinates;

        this.bookingForm.patchValue({
            [field]: item.name
        });

        clearTimeout(this.searchTimer);

        if (field === 'pickup') {

            this.pickupCoords = coordinates;
            this.pickupSuggestions = [];
            this.pickupSession = '';

        } else {

            this.destinationCoords = coordinates;
            this.destinationSuggestions = [];
            this.destinationSession = '';

        }

        console.log('Selected location: ' + item.name);

    } catch (error) {

        console.log('Selection error: ' + error);
        this.message = 'Unable to select location.';

    }

}
async getCoordinates(address: string) {

    const search = encodeURIComponent(address);

    const url = `https://api.mapbox.com/search/searchbox/v1/forward?q=${search}&country=CA&proximity=-79.3832,43.6532&limit=1&access_token=${this.mapboxToken}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
        throw new Error('Mapbox search failed');
    }

    if (!data.features || data.features.length === 0) {
        throw new Error('Location not found: ' + address);
    }

    const result = data.features[0];

    console.log('Location: ' + result.properties.name);
    console.log('GPS: ' + result.geometry.coordinates);

    return result.geometry.coordinates;

}
  // Find and display route
  async showRoute() {

    if (!this.map) {
      this.message = 'Map is not ready.';
      return;
    }

    try {

      const pickup = this.bookingForm.value.pickup;
const destination = this.bookingForm.value.destination;

if (!pickup.trim() || !destination.trim()) {
    this.message = 'Please enter both addresses.';
    return;
}

const startCoords = this.pickupCoords.length === 2
    ? this.pickupCoords
    : await this.getCoordinates(pickup);

const endCoords = this.destinationCoords.length === 2
    ? this.destinationCoords
    : await this.getCoordinates(destination);
console.log('Pickup: ' + pickup);
console.log('Pickup GPS: ' + startCoords);

console.log('Destination: ' + destination);
console.log('Destination GPS: ' + endCoords);
const start = startCoords.join(',');
const end = endCoords.join(',');

      const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${start};${end}?geometries=geojson&overview=full&access_token=${this.mapboxToken}`;

      const response = await fetch(url);
      const data = await response.json();

      if (!data.routes || data.routes.length === 0) {
        this.message = 'No route found.';
        console.log(JSON.stringify(data));
        return;
      }

      const route = data.routes[0];

      const points = route.geometry.coordinates.map(
        (point: number[]) => ({
          lat: point[1],
          lng: point[0]
        })
      );

      await this.map.removePolylines([1]);
      await this.map.removeMarkers([1, 2]);

      // Green route
      await this.map.addPolyline({
        id: 1,
        points: points,
        color: '#2DE58A',
        width: 5,
        opacity: 1
      });

      // Start and destination markers
    await this.map.addMarkers([
    {
        id: 1,
        lat: startCoords[1],
        lng: startCoords[0],
        title: pickup,
        icon: "pickup",
        imageSource: ImageSource.fromFileSync(
            "~/assets/images/pickup.png"
        )
    },
    {
        id: 2,
        lat: endCoords[1],
        lng: endCoords[0],
        title: destination,
        icon: "destination",
        imageSource: ImageSource.fromFileSync(
            "~/assets/images/destination.png"
        )
    }
]);

      // Center the map
// Automatic map zoom

const latitudes = points.map((point: any) => point.lat);
const longitudes = points.map((point: any) => point.lng);

latitudes.push(startCoords[1], endCoords[1]);
longitudes.push(startCoords[0], endCoords[0]);

await this.map.setViewport({
    bounds: {
        north: Math.max(...latitudes),
        south: Math.min(...latitudes),
        east: Math.max(...longitudes),
        west: Math.min(...longitudes)
    },
    padding: {
    top: 90,
    bottom: 65,
    left: 65,
    right: 65
},
    animated: true
});

      // Distance and duration
      this.distance =
        (route.distance / 1000).toFixed(2) + ' km';

      this.duration =
        Math.ceil(route.duration / 60) + ' min';
this.distanceKm = route.distance / 1000;

this.calculatePrices();
      this.message = 'Route found!';

      console.log('Distance: ' + this.distance);
      console.log('Duration: ' + this.duration);

    } catch (error) {

      console.log('Route error: ' + error);

      this.message = 'Unable to display route.';

    }

  }
calculatePrices() {

    this.economyPrice = 4 + this.distanceKm * 1.5;

    this.comfortPrice = 6 + this.distanceKm * 2.2;

    this.premiumPrice = 10 + this.distanceKm * 3.5;

    this.selectCar(this.selectedCar);

}
  // Vehicle selection
  selectCar(car: string) {

    this.selectedCar = car;

    this.bookingForm.patchValue({
        carType: car
    });

    if (car === 'Economy') {
        this.price = this.economyPrice;
    }

    if (car === 'Comfort') {
        this.price = this.comfortPrice;
    }

    if (car === 'Premium') {
        this.price = this.premiumPrice;
    }

}
closeConfirmation() {

    this.showConfirmation = false;

}
  // Booking form
  onBookRide() {

    if (this.bookingForm.invalid) {
      this.message = 'Please complete all fields correctly.';
      return;
    }

    console.log('===== WHERE TO? =====');
    console.log('Email: ' + this.bookingForm.value.email);
    console.log('Username: ' + this.bookingForm.value.username);
    console.log('Pickup: ' + this.bookingForm.value.pickup);
    console.log('Destination: ' + this.bookingForm.value.destination);
    console.log('Vehicle: ' + this.selectedCar);
    console.log('Estimated price: $' + this.price);
    console.log('Distance: ' + this.distance);
    console.log('Duration: ' + this.duration);

   this.showConfirmation = true;

  }

}