export interface FAQItem {
  id: string;
  category: 'product' | 'compatibility' | 'shipping' | 'usage';
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'product',
    question: 'What is RiseCore?',
    answer: 'RiseCore is a compact, travel-oriented smartphone stand engineered specifically for sleeper buses. It snaps onto compatible sleeper berth AC vent louvers or nearby interior mounting frames, holding your smartphone firmly at an ergonomic viewing angle so you do not have to hold it with your hands for 8 to 14 hours.',
  },
  {
    id: 'faq-2',
    category: 'usage',
    question: 'How does RiseCore work?',
    answer: 'RiseCore features a dual-jaw silicone-padded snap clip that grips securely onto the horizontal slats of the berth AC vent. Once clipped, a rigid tapered support arm elevates the open phone cradle, and an adjustable 360-degree ball joint with a rotating friction collar lets you adjust your phone in either landscape or portrait mode with an approximate 15-degree tilt tailored for reclining passengers.',
  },
  {
    id: 'faq-3',
    category: 'compatibility',
    question: 'Is RiseCore compatible with every sleeper bus?',
    answer: 'No phone stand has 100% universal compatibility across all Indian bus builders. RiseCore is designed to fit standard horizontal slat louvers and louvered AC vent modules found in major luxury sleeper operators (such as Volvo B11R, Scania Metrolink, BharatBenz, and popular coachbuilders like Prakash, Veera, MG). It is subject to verification depending on your specific bus berth layout. If the vent on your coach is a completely flush jet vent or has circular rotating spheres without a graspable outer rim, it may not mount securely.',
  },
  {
    id: 'faq-4',
    category: 'compatibility',
    question: 'Which smartphones can fit inside RiseCore?',
    answer: 'The open-bracket phone cradle expands to accommodate smartphones from 62mm to 88mm in width. This covers virtually all modern smartphones from iPhone mini models up to the iPhone 16 Pro Max, Samsung Galaxy S24 Ultra, Google Pixel 9 Pro, and OnePlus 12, even with standard silicone or rugged protective cases installed.',
  },
  {
    id: 'faq-5',
    category: 'usage',
    question: 'Is installation difficult or does it require tools?',
    answer: 'Installation takes less than 15 seconds and requires zero tools, adhesives, or permanent modifications. Simply depress the spring-tensioned clip lever, slide it over the vent slat, and release. To remove at the end of your trip, simply depress the lever and slide it off without leaving scratches.',
  },
  {
    id: 'faq-6',
    category: 'usage',
    question: 'Can the viewing angle be adjusted?',
    answer: 'Yes. RiseCore features an omni-directional ball joint with a textured knurled collar. You can freely swivel your phone 360 degrees between landscape (ideal for movies) and portrait (ideal for scrolling or reading), with up to 25 degrees of pivot and a 15-degree recline angle. Tightening the rotating collar locks the tension firmly so bumpy highway roads do not tilt your screen downward.',
  },
  {
    id: 'faq-7',
    category: 'product',
    question: 'What materials are used in RiseCore?',
    answer: 'RiseCore is constructed from high-tensile glass-fiber reinforced ABS polymer for rigid structural strength without added weight. Contact surfaces use high-friction matte silicone pads to dampen vehicle vibration and safeguard both your phone and the bus vent slats from scuffs. Stainless steel hardware is used in the pivot mechanism.',
  },
  {
    id: 'faq-8',
    category: 'shipping',
    question: 'How can I order and what are the payment options?',
    answer: 'You can order directly through our website. We accept all major Indian payment methods through Razorpay (UPI, Google Pay, PhonePe, Paytm, Credit/Debit cards, Net Banking) as well as Cash on Delivery (COD) for eligible pin codes across India.',
  },
  {
    id: 'faq-9',
    category: 'shipping',
    question: 'What is the return and replacement policy?',
    answer: 'We offer an honest 7-day fitment guarantee. If you test RiseCore on your trip and find that your frequent bus operator uses an incompatible vent style, or if there is any manufacturing imperfection, you can request an easy exchange or return within 7 days of delivery through our Contact page or support email.',
  },
];

