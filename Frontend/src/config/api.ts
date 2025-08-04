// Production environment check
export const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Mock mode toggle
export const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === 'true' || false;

export const GRAPHQL_URL = process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:8000/graphql';

// Helper function to get API URL
export function getApiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
}

export const MOCK_DATA = {
 
  LEADS: [
    {
      lead_id: 1,
      name: "Sandipa khadka",
      contact: "9810264883",
      address: "Kathmandu, Nepal",
      email: "sandipa@example.com",
      gender: "Female",
      city: "Kathmandu",
      landmark: "Near Central Park",
      lead_type: "Raw Data",
      source: "WhatsApp",
      category: "Residential",
      pan_vat: "PAN123456",
      company_name: "Timber Group",
      branch: "Main Branch",
      tentetive_visit_date: "2024-12-15",
      tentetive_purchase_date: "2024-12-20",
      division: "Timber",
      subdivision: "Hardwood",
      assign_to: "Sandipa",
      created_at: "2024-12-01T10:00:00Z",
      updated_at: "2024-12-01T10:00:00Z",
    },
    {
      lead_id: 2,
      name: "Kedar sir",
      contact: "9876543210",
      address: "Pokhara, Nepal",
      email: "kedar@example.com",
      gender: "Male",
      city: "Pokhara",
      landmark: "Near Lake Side",
      lead_type: "Complete",
      source: "Referral",
      category: "Commercial",
      pan_vat: "PAN789012",
      company_name: "Kedar Enterprises",
      branch: "Pokhara Branch",
      tentetive_visit_date: "2024-12-18",
      tentetive_purchase_date: "2024-12-25",
      division: "Timber",
      subdivision: "Softwood",
      assign_to: "Kedar",
      created_at: "2024-12-02T11:00:00Z",
      updated_at: "2024-12-02T11:00:00Z",
    },
  ],
  
  // Mock lead logs
  LEAD_LOGS: [
    {
      id: 1,
      action: "added",
      user: "Sandipa",
      lead_id: 1,
      timestamp: "2024-12-01T10:00:00Z",
      name: "Sandipa khadka",
      contact: "9810264883",
      email: "sandipa@example.com",
      lead_type: "Raw Data",
      source: "WhatsApp",
    },
    {
      id: 2,
      action: "updated",
      user: "Kedar",
      lead_id: 2,
      timestamp: "2024-12-02T11:00:00Z",
      name: "Kedar sir",
      contact: "9876543210",
      email: "kedar@example.com",
      lead_type: "Complete",
      source: "Referral",
    },
  ],
  
  // Mock customer leads
  CUSTOMER_LEADS: [
    {
      lead_id: 3,
      name: "Customer One",
      contact: "9801234567",
      email: "customer1@example.com",
      lead_type: "Customer",
      is_customer: true,
      created_at: "2024-12-03T09:00:00Z",
    },
  ],
};

// Helper function to check if app is in mock mode
export function isMockMode(): boolean {
  return USE_MOCKS;
}