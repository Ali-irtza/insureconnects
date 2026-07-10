export interface HomeQuoteData {
  // Step 1: Property Details
  propertyType?: string
  yearBuilt?: string
  squareFootage?: string
  
  // Step 2: Coverage
  dwellingCoverage?: string
  personalPropertyCoverage?: string
  
  // Step 3: Additional Coverage
  floodInsurance?: boolean
  earthquakeInsurance?: boolean
  umbrellaLiability?: boolean
  
  // Step 4: Household
  numberOfOccupants?: string
  haveSecuritySystem?: boolean
  smokingInHome?: boolean
  
  // Step 5: Contact
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  zipCode?: string
}

export interface AutoQuoteData {
  // Step 1: Vehicle
  year?: string
  make?: string
  model?: string
  mileage?: string
  vin?: string
  
  // Step 2: Driver
  dateOfBirth?: string
  yearsLicensed?: string
  drivingRecord?: string
  
  // Step 3: Coverage
  liabilityCoverage?: string
  collisionCoverage?: string
  comprehensiveCoverage?: string
  
  // Step 4: Additional Drivers
  additionalDrivers?: number
  
  // Step 5: Contact
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  zipCode?: string
}

export const homeQuoteSteps = [
  { number: 1, title: 'Property Details', description: 'Tell us about your home' },
  { number: 2, title: 'Coverage', description: 'Choose your coverage amounts' },
  { number: 3, title: 'Additional Coverage', description: 'Optional protections' },
  { number: 4, title: 'Household', description: 'Who lives in your home?' },
  { number: 5, title: 'Contact Information', description: 'How should we reach you?' },
]

export const autoQuoteSteps = [
  { number: 1, title: 'Vehicle Info', description: 'Tell us about your vehicle' },
  { number: 2, title: 'Driver Info', description: 'Primary driver details' },
  { number: 3, title: 'Coverage', description: 'Choose your coverage' },
  { number: 4, title: 'Additional Drivers', description: 'Other drivers on policy' },
  { number: 5, title: 'Contact Information', description: 'How should we reach you?' },
]
