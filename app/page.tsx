import BrandCarousel from '@/components/BrandCarousel'

const brandData = [
  {
    id: 1,
    name: 'TechCorp',
    logo: 'https://via.placeholder.com/200x100/4285F4/ffffff?text=TechCorp',
    description: 'Leading innovation in cloud computing and AI solutions',
    url: 'https://example.com/techcorp'
  },
  {
    id: 2,
    name: 'DesignStudio',
    logo: 'https://via.placeholder.com/200x100/EA4335/ffffff?text=DesignStudio',
    description: 'Award-winning creative agency specializing in brand identity',
    url: 'https://example.com/designstudio'
  },
  {
    id: 3,
    name: 'EcoProducts',
    logo: 'https://via.placeholder.com/200x100/34A853/ffffff?text=EcoProducts',
    description: 'Sustainable products for a greener tomorrow',
    url: 'https://example.com/ecoproducts'
  },
  {
    id: 4,
    name: 'FinanceHub',
    logo: 'https://via.placeholder.com/200x100/FBBC04/ffffff?text=FinanceHub',
    description: 'Modern banking and investment solutions',
    url: 'https://example.com/financehub'
  },
  {
    id: 5,
    name: 'HealthPlus',
    logo: 'https://via.placeholder.com/200x100/FF6B6B/ffffff?text=HealthPlus',
    description: 'Comprehensive healthcare technology platform',
    url: 'https://example.com/healthplus'
  },
  {
    id: 6,
    name: 'FoodieMarket',
    logo: 'https://via.placeholder.com/200x100/4ECDC4/ffffff?text=FoodieMarket',
    description: 'Gourmet ingredients delivered to your door',
    url: 'https://example.com/foodiemarket'
  },
  {
    id: 7,
    name: 'TravelWorld',
    logo: 'https://via.placeholder.com/200x100/95E1D3/333333?text=TravelWorld',
    description: 'Your gateway to unforgettable adventures',
    url: 'https://example.com/travelworld'
  },
  {
    id: 8,
    name: 'FashionForward',
    logo: 'https://via.placeholder.com/200x100/F38181/ffffff?text=FashionForward',
    description: 'Trendsetting apparel and accessories',
    url: 'https://example.com/fashionforward'
  },
  {
    id: 9,
    name: 'SportZone',
    logo: 'https://via.placeholder.com/200x100/AA96DA/ffffff?text=SportZone',
    description: 'Premium athletic gear and equipment',
    url: 'https://example.com/sportzone'
  },
  {
    id: 10,
    name: 'BookWorld',
    logo: 'https://via.placeholder.com/200x100/FCBAD3/333333?text=BookWorld',
    description: 'Millions of books at your fingertips',
    url: 'https://example.com/bookworld'
  }
]

export default function Home() {
  return (
    <main style={{ width: '100%', maxWidth: '1400px' }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '3rem 2rem',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
      }}>
        <h1 style={{
          textAlign: 'center',
          marginBottom: '1rem',
          fontSize: '2.5rem',
          color: '#333',
          fontWeight: 'bold'
        }}>
          Our Trusted Partners
        </h1>
        <p style={{
          textAlign: 'center',
          marginBottom: '3rem',
          color: '#666',
          fontSize: '1.1rem'
        }}>
          Discover the brands that power our success
        </p>
        <BrandCarousel brands={brandData} />
      </div>
    </main>
  )
}
