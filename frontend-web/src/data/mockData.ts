export const PIZZERIAS = [
  {
    id: "p2",
    name: "A Tradição Italiana",
    rating: 4.7,
    deliveryTime: "40-50 min",
    deliveryFee: 0.00,
    tags: ["Clássica", "Forno a Lenha"],
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=1000&auto=format&fit=crop",
    combos: [
      { id: "c3", name: "Combo Família", description: "2 Pizzas G Clássicas", price: 110.00 }
    ],
    realPhotos: [
      "https://images.unsplash.com/photo-1555072956-7758afb20e8f?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop"
    ],
    socialCreations: [
      { 
        user: "Arthur L.", 
        pizzaName: "A Suprema Cremosona", 
        likes: 124, 
        avatar: "https://i.pravatar.cc/150?u=arthur",
        price: 85.90,
        ingredients: ["Massa Fina e Crocante", "Tomate Rústico", "Pepperoni", "Bacon Artesanal", "Borda de Catupiry"]
      },
      { 
        user: "João P.", 
        pizzaName: "Calabresa Monstra", 
        likes: 89, 
        avatar: "https://i.pravatar.cc/150?u=joao",
        price: 72.50,
        ingredients: ["Massa Tradicional", "Tomate Rústico", "Mussarela", "Calabresa", "Cebola Roxa"]
      }
    ],
    reviews: [
      { user: "Camila S.", text: "Massa fininha e crocante, a melhor da região!", rating: 5 },
      { user: "Roberto D.", text: "Ingredientes sempre muito frescos.", rating: 4 }
    ]
  },
  {
    id: "p1",
    name: "MonteAqui Premium",
    rating: 4.9,
    deliveryTime: "30-40 min",
    deliveryFee: 5.99,
    tags: ["Artesanal", "Premium"],
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop",
    combos: [
      { id: "c1", name: "Combo Casal Premium", description: "1 Pizza G + 2 Bebidas", price: 89.90 },
      { id: "c2", name: "Combo Executivo", description: "1 Pizza P + 1 Bebida", price: 45.90 }
    ],
    realPhotos: [
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=1000&auto=format&fit=crop"
    ],
    socialCreations: [
      { 
        user: "Mariana K.", 
        pizzaName: "Queijolatra Fit", 
        likes: 210, 
        avatar: "https://i.pravatar.cc/150?u=mari",
        price: 65.00,
        ingredients: ["Massa Couve-Flor (Low Carb)", "Pesto de Manjericão", "Queijo Vegano", "Shitake"]
      }
    ],
    reviews: [
      { user: "Fernanda L.", text: "A montagem pelo app 3D não travou, incrível e chegou certinho!", rating: 5 }
    ]
  },
  {
    id: "p3",
    name: "Verde & Vida (Vegana)",
    rating: 4.8,
    deliveryTime: "25-35 min",
    deliveryFee: 4.50,
    tags: ["Vegana", "Low Carb", "Sem Glúten"],
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop",
    combos: [
      { id: "c4", name: "Combo Zero Glúten", description: "Massa Couve Flor + Queijo Vegano", price: 65.00 },
      { id: "c5", name: "Super Fit", description: "Pizza Low Carb + Suco Natural", price: 55.00 }
    ]
  }
];

export const INGREDIENTS_DB = {
  dough: [
    { id: 'd1', name: 'Tradicional', price: 0, image: 'https://images.unsplash.com/photo-1506280754576-f6fa8a873ce4?auto=format&fit=crop&w=150&q=80' },
    { id: 'd2', name: 'Fina e Crocante', price: 0, image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=150&q=80' },
    { id: 'd3', name: 'Pan (Massa Alta)', price: 5, image: 'https://images.unsplash.com/photo-1579564858273-0498a444dcd5?auto=format&fit=crop&w=150&q=80' },
    { id: 'd4', name: 'Sem Glúten', price: 10, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=150&q=80' },
    { id: 'd5', name: 'Couve-Flor (Low Carb)', price: 12, image: 'https://images.unsplash.com/photo-1522080373204-03ced27ddabf?auto=format&fit=crop&w=150&q=80' },
  ],
  sauce: [
    { id: 's1', name: 'Tomate Rústico', price: 0, image: 'https://images.unsplash.com/photo-1568227481190-671e224be4c1?auto=format&fit=crop&w=150&q=80' },
    { id: 's2', name: 'Branco Especial', price: 3, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=150&q=80' },
    { id: 's3', name: 'Pesto de Manjericão', price: 5, image: 'https://images.unsplash.com/photo-1628173432076-788b1cc9de00?auto=format&fit=crop&w=150&q=80' },
  ],
  toppings: [
    { id: 't1', name: 'Mussarela', price: 5, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=150&q=80' },
    { id: 't2', name: 'Pepperoni', price: 8, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=150&q=80' },
    { id: 't3', name: 'Cebola Roxa', price: 3, image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?auto=format&fit=crop&w=150&q=80' },
    { id: 't4', name: 'Catupiry Original', price: 7, image: 'https://images.unsplash.com/photo-1634458890288-7e53f19e48ab?auto=format&fit=crop&w=150&q=80' },
    { id: 't5', name: 'Bacon Artesanal', price: 8, image: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?auto=format&fit=crop&w=150&q=80' },
    { id: 't6', name: 'Manjericão Fresco', price: 2, image: 'https://images.unsplash.com/photo-1596404739276-8f3a3dcc45ee?auto=format&fit=crop&w=150&q=80' },
    { id: 't7', name: 'Shitake', price: 10, image: 'https://images.unsplash.com/photo-1533758223974-90a427ce33a0?auto=format&fit=crop&w=150&q=80' },
    { id: 't8', name: 'Queijo Vegano', price: 8, image: 'https://images.unsplash.com/photo-1615486171448-4fdcb38e0729?auto=format&fit=crop&w=150&q=80' },
    { id: 't9', name: 'Calabresa', price: 6, image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=150&q=80' },
    { id: 't10', name: 'Palmito', price: 6, image: 'https://images.unsplash.com/photo-1596796338515-5c1cfb9b2ed3?auto=format&fit=crop&w=150&q=80' },
  ],
  border: [
    { id: 'b1', name: 'Sem Borda', price: 0, image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=150&q=80' },
    { id: 'b2', name: 'Borda de Catupiry', price: 8, image: 'https://images.unsplash.com/photo-1634458890288-7e53f19e48ab?auto=format&fit=crop&w=150&q=80' },
    { id: 'b3', name: 'Borda de Cheddar', price: 8, image: 'https://images.unsplash.com/photo-1550096141-7649561debc8?auto=format&fit=crop&w=150&q=80' },
    { id: 'b4', name: 'Borda Pãozinho (Alho)', price: 10, image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=150&q=80' },
  ]
};
