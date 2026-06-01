export const PIZZERIAS = [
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
    ]
  },
  {
    id: "p2",
    name: "A Tradição Italiana",
    rating: 4.7,
    deliveryTime: "40-50 min",
    deliveryFee: 0.00,
    tags: ["Clássica", "Forno a Lenha"],
    image: "https://images.unsplash.com/photo-1604381536136-e81881515bb5?q=80&w=1000&auto=format&fit=crop",
    combos: [
      { id: "c3", name: "Combo Família", description: "2 Pizzas G Clássicas", price: 110.00 }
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
    { id: 'd1', name: 'Tradicional', price: 0 },
    { id: 'd2', name: 'Fina e Crocante', price: 0 },
    { id: 'd3', name: 'Pan (Massa Alta)', price: 5 },
    { id: 'd4', name: 'Sem Glúten', price: 10 },
    { id: 'd5', name: 'Couve-Flor (Low Carb)', price: 12 },
  ],
  sauce: [
    { id: 's1', name: 'Tomate Rústico', price: 0 },
    { id: 's2', name: 'Branco Especial', price: 3 },
    { id: 's3', name: 'Pesto de Manjericão', price: 5 },
  ],
  toppings: [
    { id: 't1', name: 'Mussarela', price: 5 },
    { id: 't2', name: 'Pepperoni', price: 8 },
    { id: 't3', name: 'Cebola Roxa', price: 3 },
    { id: 't4', name: 'Catupiry Original', price: 7 },
    { id: 't5', name: 'Bacon Artesanal', price: 8 },
    { id: 't6', name: 'Manjericão Fresco', price: 2 },
    { id: 't7', name: 'Shitake', price: 10 },
    { id: 't8', name: 'Queijo Vegano', price: 8 },
    { id: 't9', name: 'Calabresa', price: 6 },
    { id: 't10', name: 'Palmito', price: 6 },
  ],
  border: [
    { id: 'b1', name: 'Sem Borda', price: 0 },
    { id: 'b2', name: 'Borda de Catupiry', price: 8 },
    { id: 'b3', name: 'Borda de Cheddar', price: 8 },
    { id: 'b4', name: 'Borda Pãozinho (Alho)', price: 10 },
  ]
};
