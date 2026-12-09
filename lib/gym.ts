export const gym = {
  name: 'Vyankateshwara',
  tagline: 'Built by Discipline. Defined by Strength.',
  address: '', phone: '', email: '', whatsapp: '', mapUrl: '', mapEmbedUrl: '',
  hours: [] as string[],
  social: [] as { label: string; url: string }[],
  history: '', founder: '',
  heroImage: '/photos/hero-campaign.webp',
  introPhoto: { image: '/photos/floor.jpg', alt: 'Racks, benches and free weights in a gym', caption: 'Reference photography' },
  paymentMethods: '', taxes: '', validity: '', cancellations: '', freezing: '', discounts: '',
  promotion: '',
  samplePrices: true,
  facilities: [] as { name: string; description: string; image: string; alt: string }[],
  safety: '',
  trainers: [] as { name: string; specialty: string; certifications: string; experience: string; philosophy: string; image: string }[],
  stories: [] as { name: string; quote: string; before?: string; after?: string }[],
  gallery: [] as { image: string; alt: string; category: string }[],
}

export const benefitNames = ['Gym floor access', 'Strength training equipment', 'Cardio equipment', 'General trainer assistance', 'Fitness assessment', 'Locker facility', 'Personal training availability']

const pendingBenefits: (boolean | null)[] = [null, null, null, null, null, null, null]

export const plans = [
  { id: 'monthly', name: 'Monthly', months: 1, fee: 1500, benefits: [...pendingBenefits] },
  { id: 'quarterly', name: 'Quarterly', months: 3, fee: 3999, benefits: [...pendingBenefits] },
  { id: 'half-yearly', name: 'Half Yearly', months: 6, fee: 6999, benefits: [...pendingBenefits] },
  { id: 'annual', name: 'Annual', months: 12, fee: 11999, benefits: [...pendingBenefits] },
]

export const services = [
  ['Personal Training — Monthly', 5000], ['Single Day Pass', 200],
  ['Fitness Assessment', 500], ['Registration Fee', 500], ['Nutrition Consultation', 1000],
] as const

export const programs = [
  { name: 'Strength Training', image: 'strength', description: 'Build a foundation in compound lifts, then progress your load and technique at a pace you can sustain.' },
  { name: 'Weight Loss', image: 'fitness', description: 'Build a consistent routine with resistance work and conditioning matched to your starting point.' },
  { name: 'Muscle Building', image: 'muscle', description: 'Use targeted resistance training, planned volume and time to recover between sessions.' },
  { name: 'Functional Fitness', image: 'functional', description: 'Practice carries, hinges, pushes and pulls to build strength you can use outside the gym.' },
  { name: 'Personal Training', image: 'personal', description: 'Ask about one-to-one sessions and a plan built around your goals, schedule and experience.' },
  { name: 'Cardio and Endurance', image: 'cardio', description: 'Improve your work capacity through steady sessions and intervals you can build on week by week.' },
]

export const nav = [
  ['/', 'Home'], ['/about', 'About Us'], ['/facilities', 'Facilities'], ['/programs', 'Training Programs'],
  ['/trainers', 'Trainers'], ['/membership', 'Membership & Fees'], ['/gallery', 'Gallery'], ['/contact', 'Contact'],
] as const

export const galleryCategories = ['Gym Interior', 'Equipment', 'Training Sessions', 'Events', 'Member Transformations']

export const referenceGallery = [
  { image: '/photos/floor.jpg', alt: 'Gym floor with racks and benches', category: 'Gym Interior' },
  { image: '/photos/fitness.jpg', alt: 'Rows of equipment in a fitness studio', category: 'Equipment' },
  { image: '/photos/strength.jpg', alt: 'Athlete working with a barbell', category: 'Training Sessions' },
  { image: '/photos/hero.jpg', alt: 'Athlete training in a gym', category: 'Training Sessions' },
]

export const rupees = (value: number) => '₹' + new Intl.NumberFormat('en-IN').format(value)
export const whatsappUrl = (message: string) => gym.whatsapp ? 'https://wa.me/' + gym.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(message) : ''
