export interface Location {
    latitude: number;
    longitude: number;
}

export interface AccessibilityGuide {
    access: string;
    adaptedEquipment: string[];
    receptionConditions: string;
}

export interface Exhibition {
    id: string;
    title: string;
    theme: string;
    shortDescription: string;
    startDate: string | null;
    endDate: string | null;
    type: string;
    museumId: string;
}

export interface Museum {
    id: string;
    name: string;
    image: string;
    description: string;
    city: string;
    address: string;
    location: Location;
    domain: string;
    openingHours: string;
    prices: string;
    accessibility: string;
    services: string[];
    accessibilityGuide?: AccessibilityGuide;
    exhibitions?: Exhibition[];
}