// // app/page.tsx
// 'use client';

// import { 
//   Theater, 
//   DollarSign, 
//   Armchair, 
//   BarChart3,
//   Users,
//   Grid3x3,
//   Ticket,
//   Menu,
//   Hash,
//   Asterisk,
//   Calculator,
//   ListChecks,
//   Eye,
//   FileText,
//   ShoppingCart,
//   DollarSignIcon,
//   LayoutDashboard
// } from 'lucide-react';
// import { motion } from 'framer-motion';

// const fadeInUp = {
//   initial: { opacity: 0, y: 20 },
//   animate: { opacity: 1, y: 0 },
//   transition: { duration: 0.5 }
// };

// const staggerContainer = {
//   animate: {
//     transition: {
//       staggerChildren: 0.1
//     }
//   }
// };

// export default function Home() {
//   // Program information based on the actual code
//   const programInfo = {
//     name: "Theatre Ticket Booking System",
//     rows: 15,
//     seats: 30,
//     totalSeats: 450,
//     symbols: [
//       { symbol: "#", meaning: "Open Seat", color: "bg-green-100 border-green-500", text: "green" },
//       { symbol: "*", meaning: "Taken Seat", color: "bg-purple-100 border-purple-500", text: "purple" }
//     ]
//   };

//   // Functions from the program explained simply
//   const functions = [
//     {
//       name: "display()",
//       icon: <Eye className="w-6 h-6" />,
//       purpose: "Shows the seating chart",
//       howItWorks: "The computer draws all 15 rows and 30 seats. It uses # for empty seats and * for taken seats.",
//       example: "Row 1    # # # * # # # * # # # # * # # # # # * # # # # # # * # # # #",
//       color: "from-blue-500 to-cyan-500"
//     },
//     {
//       name: "setup_prices()",
//       icon: <DollarSign className="w-6 h-6" />,
//       purpose: "Sets the price for each row",
//       howItWorks: "The program asks you to type in how much each row should cost. It saves all 15 prices in a list.",
//       example: "Row 1 = $10, Row 2 = $12, Row 3 = $15 ... and so on",
//       color: "from-green-500 to-emerald-500"
//     },
//     {
//       name: "Buy()",
//       icon: <ShoppingCart className="w-6 h-6" />,
//       purpose: "Buys a ticket",
//       howItWorks: "You pick a row and seat number. The computer checks if it's empty (#). If yes, it changes it to taken (*) and adds the price to total sales.",
//       example: "Buy Row 5, Seat 12 → Changes # to * → Adds $20 to total money",
//       color: "from-orange-500 to-amber-500"
//     },
//     {
//       name: "Total()",
//       icon: <Calculator className="w-6 h-6" />,
//       purpose: "Shows total tickets sold and money made",
//       howItWorks: "The computer counts all the * marks (taken seats) to know tickets sold. It also adds up all the money from ticket sales.",
//       example: "Total Tickets Sold = 156\nTotal Sale = $2,340",
//       color: "from-purple-500 to-pink-500"
//     },
//     {
//       name: "report()",
//       icon: <FileText className="w-6 h-6" />,
//       purpose: "Shows how many seats are left",
//       howItWorks: "The computer looks at each row and counts how many # (empty seats) are still there.",
//       example: "Row 1 = 24 left\nRow 2 = 18 left\nRow 3 = 27 left",
//       color: "from-red-500 to-rose-500"
//     }
//   ];

//   // How the program runs step by step
//   const programFlow = [
//     { step: 1, action: "Program Starts", description: "The computer sets up 15 rows with 30 seats each, all empty (#)" },
//     { step: 2, action: "Set Prices", description: "You type in the price for each row (1 to 15)" },
//     { step: 3, action: "Show Menu", description: "The program shows you 5 choices: Buy, Total Sales, Report, Display, Exit" },
//     { step: 4, action: "Your Choice", description: "You pick what you want to do (1-5)" },
//     { step: 5, action: "Do It!", description: "The program does what you asked and shows the result" },
//     { step: 6, action: "Repeat", description: "Goes back to the menu so you can do more things!" }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-purple-50">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 via-pink-400/10 to-indigo-400/10" />
//         <div className="container mx-auto px-4 py-12 md:py-16 relative">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="text-center max-w-4xl mx-auto"
//           >
//             <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
//               <Theater className="w-4 h-4" />
//               Welcome to the Theatre Ticket Program!
//             </div>
//             <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//               Meet Our Ticket Computer:
//               <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
//                 The # and * Show!
//               </span>
//             </h1>
//             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//               Every theater has a secret language. Ours uses <span className="font-bold text-green-600 bg-green-100 px-2 py-1 rounded">#</span> for empty seats 
//               and <span className="font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded">*</span> for taken seats. Let's see how it all works!
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Quick Stats - The Theater Numbers */}
//       <section className="py-8">
//         <div className="container mx-auto px-4">
//           <motion.div
//             variants={staggerContainer}
//             initial="initial"
//             whileInView="animate"
//             viewport={{ once: true }}
//             className="max-w-4xl mx-auto"
//           >
//             <div className="grid grid-cols-3 gap-4">
//               {[
//                 { icon: <Grid3x3 className="w-8 h-8" />, label: "Rows", value: programInfo.rows, color: "from-blue-500 to-blue-600" },
//                 { icon: <Armchair className="w-8 h-8" />, label: "Seats per Row", value: programInfo.seats, color: "from-green-500 to-green-600" },
//                 { icon: <Users className="w-8 h-8" />, label: "Total Seats", value: programInfo.totalSeats, color: "from-purple-500 to-purple-600" }
//               ].map((stat, index) => (
//                 <motion.div key={index} variants={fadeInUp}>
//                   <div className={`bg-gradient-to-br ${stat.color} rounded-xl p-4 text-white shadow-lg text-center`}>
//                     <div className="flex justify-center mb-2">{stat.icon}</div>
//                     <p className="text-2xl font-bold">{stat.value}</p>
//                     <p className="text-sm text-white/80">{stat.label}</p>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* The Secret Code - # and * Explained */}
//       <section className="py-8">
//         <div className="container mx-auto px-4">
//           <motion.div
//             variants={fadeInUp}
//             initial="initial"
//             whileInView="animate"
//             viewport={{ once: true }}
//             className="max-w-4xl mx-auto"
//           >
//             <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
//               <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                 <Hash className="w-6 h-6 text-gray-700" />
//                 <span>The Theater's Secret Code</span>
//               </h2>
//               <p className="text-gray-600 mb-6">
//                 Just like spies have secret codes, our theater uses two special symbols to remember seats:
//               </p>
              
//               <div className="grid md:grid-cols-2 gap-6">
//                 <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
//                   <div className="flex items-center gap-4 mb-3">
//                     <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-3xl font-bold">
//                       #
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-bold text-green-700">Open Seat</h3>
//                       <p className="text-green-600">(Available to buy)</p>
//                     </div>
//                   </div>
//                   <p className="text-gray-700">
//                     When you see <span className="font-bold text-green-600 bg-green-100 px-2 py-1 rounded">#</span> in the seating chart, 
//                     that means the seat is empty and waiting for someone like you!
//                   </p>
//                 </div>

//                 <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-200">
//                   <div className="flex items-center gap-4 mb-3">
//                     <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center text-white text-3xl font-bold">
//                       *
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-bold text-purple-700">Taken Seat</h3>
//                       <p className="text-purple-600">(Already booked)</p>
//                     </div>
//                   </div>
//                   <p className="text-gray-700">
//                     When you see <span className="font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded">*</span>, that seat is already 
//                     taken by someone else. Better pick another one!
//                   </p>
//                 </div>
//               </div>

//               {/* Example Row */}
//               <div className="mt-6 p-4 bg-gray-50 rounded-xl">
//                 <h4 className="font-bold text-gray-700 mb-2">Here's what one row looks like:</h4>
//                 <div className="font-mono text-xl bg-white p-4 rounded-lg border border-gray-200 text-center">
//                   <span className="text-green-600"># # #</span> <span className="text-purple-600">*</span> <span className="text-green-600"># # # #</span> <span className="text-purple-600">* *</span> <span className="text-green-600"># # # # #</span>
//                 </div>
//                 <p className="text-sm text-gray-500 mt-2 text-center">
//                   This row has 8 taken seats (<span className="text-purple-600">*</span>) and 22 empty seats (<span className="text-green-600">#</span>)
//                 </p>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* How the Program Runs */}
//       <section className="py-8">
//         <div className="container mx-auto px-4">
//           <motion.div
//             variants={fadeInUp}
//             initial="initial"
//             whileInView="animate"
//             viewport={{ once: true }}
//             className="max-w-4xl mx-auto"
//           >
//             <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
//               <LayoutDashboard className="w-6 h-6 text-indigo-500" />
//               The Program's Journey
//             </h2>
            
//             <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
//               <div className="space-y-4">
//                 {programFlow.map((item) => (
//                   <div key={item.step} className="flex items-start gap-4">
//                     <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-700 flex-shrink-0">
//                       {item.step}
//                     </div>
//                     <div className="flex-1">
//                       <h3 className="font-bold text-gray-900">{item.action}</h3>
//                       <p className="text-gray-600">{item.description}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Menu Display */}
//               <div className="mt-6 p-4 bg-gray-900 text-green-400 rounded-lg font-mono">
//                 <p className="mb-2">MAIN MENU</p>
//                 <p>1. Buy Ticket</p>
//                 <p>2. Total Sales</p>
//                 <p>3. View Availability</p>
//                 <p>4. Display Seating Chart</p>
//                 <p>5. Exit</p>
//                 <p className="mt-2">Enter Choice = _</p>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* The Functions - What Each Part Does */}
//       <section className="py-8">
//         <div className="container mx-auto px-4">
//           <motion.div
//             variants={staggerContainer}
//             initial="initial"
//             whileInView="animate"
//             viewport={{ once: true }}
//             className="max-w-4xl mx-auto"
//           >
//             <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
//               <ListChecks className="w-6 h-6 text-purple-500" />
//               Meet the Program's Helpers (Functions)
//             </h2>

//             <div className="space-y-4">
//               {functions.map((func, index) => (
//                 <motion.div key={index} variants={fadeInUp}>
//                   <div className="bg-white rounded-xl p-5 shadow-md border border-gray-200">
//                     <div className="flex items-start gap-3">
//                       <div className={`bg-gradient-to-br ${func.color} w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0`}>
//                         {func.icon}
//                       </div>
//                       <div className="flex-1">
//                         <div className="flex items-center gap-2 mb-2">
//                           <h3 className="font-bold text-gray-900">{func.name}</h3>
//                           <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">function</span>
//                         </div>
//                         <p className="text-sm text-gray-700 mb-2"><span className="font-bold">What it does:</span> {func.purpose}</p>
//                         <p className="text-sm text-gray-700 mb-2"><span className="font-bold">How it works:</span> {func.howItWorks}</p>
//                         <div className="bg-gray-50 p-2 rounded text-xs font-mono text-gray-800">
//                           {func.example}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Example Run - Show What Happens */}
//       <section className="py-8">
//         <div className="container mx-auto px-4">
//           <motion.div
//             variants={fadeInUp}
//             initial="initial"
//             whileInView="animate"
//             viewport={{ once: true }}
//             className="max-w-4xl mx-auto"
//           >
//             <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
//               <DollarSignIcon className="w-6 h-6 text-green-500" />
//               Let's Watch It Work!
//             </h2>

//             <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-xl">
//               <p className="text-center text-lg mb-4">🎬 A Trip to the Theater Computer 🎬</p>
              
//               <div className="space-y-3 font-mono text-sm">
//                 <p className="text-green-400">{'='*60}</p>
//                 <p className="text-yellow-300">Step 1: Setting up prices...</p>
//                 <p className="text-gray-300">Enter price for Row 1: <span className="text-white">10</span></p>
//                 <p className="text-gray-300">Enter price for Row 2: <span className="text-white">12</span></p>
//                 <p className="text-gray-300">Enter price for Row 3: <span className="text-white">15</span></p>
//                 <p className="text-green-400">✓ Prices saved!</p>
                
//                 <p className="text-yellow-300 mt-4">Step 2: Display seating chart</p>
//                 <p className="text-cyan-300">Row 1    # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #</p>
//                 <p className="text-cyan-300">Row 2    # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #</p>
//                 <p className="text-gray-400">(all 15 rows look like this - all # because no tickets sold yet)</p>
                
//                 <p className="text-yellow-300 mt-4">Step 3: Someone buys a ticket!</p>
//                 <p className="text-gray-300">Enter Choice = <span className="text-white">1</span></p>
//                 <p className="text-gray-300">Enter Row number = <span className="text-white">3</span></p>
//                 <p className="text-gray-300">Enter Seat number = <span className="text-white">15</span></p>
//                 <p className="text-green-400">✓ Ticket booked! Price: $15.00</p>
                
//                 <p className="text-yellow-300 mt-4">Step 4: Check total sales</p>
//                 <p className="text-gray-300">Enter Choice = <span className="text-white">2</span></p>
//                 <p className="text-white">Total Tickets Sold = 1</p>
//                 <p className="text-white">Total Sale = $15.00</p>
                
//                 <p className="text-yellow-300 mt-4">Step 5: See what changed</p>
//                 <p className="text-gray-300">Enter Choice = <span className="text-white">4</span></p>
//                 <p className="text-cyan-300">Row 1    # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #</p>
//                 <p className="text-cyan-300">Row 2    # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #</p>
//                 <p className="text-cyan-300">Row 3    # # # # # # # # # # # # # # <span className="text-purple-400 font-bold">*</span> # # # # # # # # # # # # # #</p>
//                 <p className="text-gray-400">See that * in Row 3? That's the ticket we just bought!</p>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Memory Lane - How the Computer Remembers */}
//       <section className="py-8">
//         <div className="container mx-auto px-4">
//           <motion.div
//             variants={fadeInUp}
//             initial="initial"
//             whileInView="animate"
//             viewport={{ once: true }}
//             className="max-w-4xl mx-auto"
//           >
//             <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
//               <h2 className="text-2xl font-bold text-gray-900 mb-4">🧠 The Computer's Memory</h2>
//               <p className="text-gray-600 mb-4">
//                 Inside the computer, it keeps three special boxes to remember everything:
//               </p>
              
//               <div className="grid md:grid-cols-3 gap-4">
//                 <div className="bg-blue-50 p-4 rounded-xl">
//                   <h3 className="font-bold text-blue-700 mb-2">Box #1: Auditorium</h3>
//                   <p className="text-sm text-gray-700">Stores all 450 seats as 0s and 1s</p>
//                   <div className="mt-2 font-mono text-xs bg-white p-2 rounded">
//                     0 = # (empty)<br />
//                     1 = * (taken)
//                   </div>
//                 </div>
//                 <div className="bg-green-50 p-4 rounded-xl">
//                   <h3 className="font-bold text-green-700 mb-2">Box #2: prices</h3>
//                   <p className="text-sm text-gray-700">Stores the 15 row prices</p>
//                   <div className="mt-2 font-mono text-xs bg-white p-2 rounded">
//                     prices[0] = $10 (Row 1)<br />
//                     prices[1] = $12 (Row 2)
//                   </div>
//                 </div>
//                 <div className="bg-purple-50 p-4 rounded-xl">
//                   <h3 className="font-bold text-purple-700 mb-2">Box #3: total_sales</h3>
//                   <p className="text-sm text-gray-700">Keeps adding ticket money</p>
//                   <div className="mt-2 font-mono text-xs bg-white p-2 rounded">
//                     Starts at $0<br />
//                     +$10, +$12, +$15...
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

      
      
//     </div>
//   );
// }




// app/page.tsx
'use client';

import { 
  Theater, 
  DollarSign, 
  Armchair, 
  BarChart3,
  Users,
  Grid3x3,
  Ticket,
  Menu,
  Hash,
  Asterisk,
  Calculator,
  ListChecks,
  Eye,
  FileText,
  ShoppingCart,
  LayoutDashboard
} from 'lucide-react';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  // Program information based on the actual code
  const programInfo = {
    name: "Theatre Ticket Booking System",
    rows: 15,
    seats: 30,
    totalSeats: 450,
    symbols: [
      { symbol: "#", meaning: "Open Seat", color: "bg-green-100 border-green-500", text: "green" },
      { symbol: "*", meaning: "Taken Seat", color: "bg-purple-100 border-purple-500", text: "purple" }
    ]
  };

  // Functions from the program explained simply
  const functions = [
    {
      name: "display()",
      icon: <Eye className="w-6 h-6" />,
      purpose: "Shows the seating chart",
      howItWorks: "The computer draws all 15 rows and 30 seats. It uses # for empty seats and * for taken seats.",
      example: "Row 1    # # # * # # # * # # # # * # # # # # * # # # # # # * # # # #",
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "setup_prices()",
      icon: <DollarSign className="w-6 h-6" />,
      purpose: "Sets the price for each row",
      howItWorks: "The program asks you to type in how much each row should cost. It saves all 15 prices in a list.",
      example: "Row 1 = $10, Row 2 = $12, Row 3 = $15 ... and so on",
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "Buy()",
      icon: <ShoppingCart className="w-6 h-6" />,
      purpose: "Buys a ticket",
      howItWorks: "You pick a row and seat number. The computer checks if it's empty (#). If yes, it changes it to taken (*) and adds the price to total sales.",
      example: "Buy Row 5, Seat 12 → Changes # to * → Adds $20 to total money",
      color: "from-orange-500 to-amber-500"
    },
    {
      name: "Total()",
      icon: <Calculator className="w-6 h-6" />,
      purpose: "Shows total tickets sold and money made",
      howItWorks: "The computer counts all the * marks (taken seats) to know tickets sold. It also adds up all the money from ticket sales.",
      example: "Total Tickets Sold = 156\nTotal Sale = $2,340",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "report()",
      icon: <FileText className="w-6 h-6" />,
      purpose: "Shows how many seats are left",
      howItWorks: "The computer looks at each row and counts how many # (empty seats) are still there.",
      example: "Row 1 = 24 left\nRow 2 = 18 left\nRow 3 = 27 left",
      color: "from-red-500 to-rose-500"
    }
  ];

  // How the program runs step by step
  const programFlow = [
    { step: 1, action: "Program Starts", description: "The computer sets up 15 rows with 30 seats each, all empty (#)" },
    { step: 2, action: "Set Prices", description: "You type in the price for each row (1 to 15)" },
    { step: 3, action: "Show Menu", description: "The program shows you 5 choices: Buy, Total Sales, Report, Display, Exit" },
    { step: 4, action: "Your Choice", description: "You pick what you want to do (1-5)" },
    { step: 5, action: "Do It!", description: "The program does what you asked and shows the result" },
    { step: 6, action: "Repeat", description: "Goes back to the menu so you can do more things!" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 via-pink-400/10 to-indigo-400/10" />
        <div className="container mx-auto px-4 py-12 md:py-16 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
              <Theater className="w-4 h-4" />
              Welcome to the Theatre Ticket Program!
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Ticket Computer:
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                The # and * Show!
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every theater has a secret language. Ours uses <span className="font-bold text-green-600 bg-green-100 px-2 py-1 rounded">#</span> for empty seats 
              and <span className="font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded">*</span> for taken seats. Let's see how it all works!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats - The Theater Numbers */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: <Grid3x3 className="w-8 h-8" />, label: "Rows", value: programInfo.rows, color: "from-blue-500 to-blue-600" },
                { icon: <Armchair className="w-8 h-8" />, label: "Seats per Row", value: programInfo.seats, color: "from-green-500 to-green-600" },
                { icon: <Users className="w-8 h-8" />, label: "Total Seats", value: programInfo.totalSeats, color: "from-purple-500 to-purple-600" }
              ].map((stat, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <div className={`bg-gradient-to-br ${stat.color} rounded-xl p-4 text-white shadow-lg text-center`}>
                    <div className="flex justify-center mb-2">{stat.icon}</div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-white/80">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Secret Code - # and * Explained */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Hash className="w-6 h-6 text-gray-700" />
                <span>The Theater's Secret Code</span>
              </h2>
              <p className="text-gray-600 mb-6">
                Just like spies have secret codes, our theater uses two special symbols to remember seats:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-3xl font-bold">
                      #
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-green-700">Open Seat</h3>
                      <p className="text-green-600">(Available to buy)</p>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    When you see <span className="font-bold text-green-600 bg-green-100 px-2 py-1 rounded">#</span> in the seating chart, 
                    that means the seat is empty and waiting for someone like you!
                  </p>
                </div>

                <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-200">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center text-white text-3xl font-bold">
                      *
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-purple-700">Taken Seat</h3>
                      <p className="text-purple-600">(Already booked)</p>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    When you see <span className="font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded">*</span>, that seat is already 
                    taken by someone else. Better pick another one!
                  </p>
                </div>
              </div>

              {/* Example Row */}
              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <h4 className="font-bold text-gray-700 mb-2">Here's what one row looks like:</h4>
                <div className="font-mono text-xl bg-white p-4 rounded-lg border border-gray-200 text-center">
                  <span className="text-green-600"># # #</span> <span className="text-purple-600">*</span> <span className="text-green-600"># # # #</span> <span className="text-purple-600">* *</span> <span className="text-green-600"># # # # #</span>
                </div>
                <p className="text-sm text-gray-500 mt-2 text-center">
                  This row has 8 taken seats (<span className="text-purple-600">*</span>) and 22 empty seats (<span className="text-green-600">#</span>)
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How the Program Runs */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <LayoutDashboard className="w-6 h-6 text-indigo-500" />
              The Program's Journey
            </h2>
            
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
              <div className="space-y-4">
                {programFlow.map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-700 flex-shrink-0">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">{item.action}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Menu Display */}
              <div className="mt-6 p-4 bg-gray-900 text-green-400 rounded-lg font-mono">
                <p className="mb-2">MAIN MENU</p>
                <p>1. Buy Ticket</p>
                <p>2. Total Sales</p>
                <p>3. View Availability</p>
                <p>4. Display Seating Chart</p>
                <p>5. Exit</p>
                <p className="mt-2">Enter Choice = _</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Functions - What Each Part Does */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <ListChecks className="w-6 h-6 text-purple-500" />
              Meet the Program's Helpers (Functions)
            </h2>

            <div className="space-y-4">
              {functions.map((func, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <div className="bg-white rounded-xl p-5 shadow-md border border-gray-200">
                    <div className="flex items-start gap-3">
                      <div className={`bg-gradient-to-br ${func.color} w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0`}>
                        {func.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-bold text-gray-900">{func.name}</h3>
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">function</span>
                        </div>
                        <p className="text-sm text-gray-700 mb-2"><span className="font-bold">What it does:</span> {func.purpose}</p>
                        <p className="text-sm text-gray-700 mb-2"><span className="font-bold">How it works:</span> {func.howItWorks}</p>
                        <div className="bg-gray-50 p-2 rounded text-xs font-mono text-gray-800">
                          {func.example}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Example Run - Show What Happens */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <DollarSign className="w-6 h-6 text-green-500" />
              Let's Watch It Work!
            </h2>

            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-xl">
              <p className="text-center text-lg mb-4">🎬 A Trip to the Theater Computer 🎬</p>
              
              <div className="space-y-3 font-mono text-sm">
                <p className="text-green-400">{'='.repeat(60)}</p>
                <p className="text-yellow-300">Step 1: Setting up prices...</p>
                <p className="text-gray-300">Enter price for Row 1: <span className="text-white">10</span></p>
                <p className="text-gray-300">Enter price for Row 2: <span className="text-white">12</span></p>
                <p className="text-gray-300">Enter price for Row 3: <span className="text-white">15</span></p>
                <p className="text-green-400">✓ Prices saved!</p>
                
                <p className="text-yellow-300 mt-4">Step 2: Display seating chart</p>
                <p className="text-cyan-300">Row 1    # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #</p>
                <p className="text-cyan-300">Row 2    # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #</p>
                <p className="text-gray-400">(all 15 rows look like this - all # because no tickets sold yet)</p>
                
                <p className="text-yellow-300 mt-4">Step 3: Someone buys a ticket!</p>
                <p className="text-gray-300">Enter Choice = <span className="text-white">1</span></p>
                <p className="text-gray-300">Enter Row number = <span className="text-white">3</span></p>
                <p className="text-gray-300">Enter Seat number = <span className="text-white">15</span></p>
                <p className="text-green-400">✓ Ticket booked! Price: $15.00</p>
                
                <p className="text-yellow-300 mt-4">Step 4: Check total sales</p>
                <p className="text-gray-300">Enter Choice = <span className="text-white">2</span></p>
                <p className="text-white">Total Tickets Sold = 1</p>
                <p className="text-white">Total Sale = $15.00</p>
                
                <p className="text-yellow-300 mt-4">Step 5: See what changed</p>
                <p className="text-gray-300">Enter Choice = <span className="text-white">4</span></p>
                <p className="text-cyan-300">Row 1    # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #</p>
                <p className="text-cyan-300">Row 2    # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #</p>
                <p className="text-cyan-300">Row 3    # # # # # # # # # # # # # # <span className="text-purple-400 font-bold">*</span> # # # # # # # # # # # # # #</p>
                <p className="text-gray-400">See that * in Row 3? That's the ticket we just bought!</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Memory Lane - How the Computer Remembers */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">🧠 The Computer's Memory</h2>
              <p className="text-gray-600 mb-4">
                Inside the computer, it keeps three special boxes to remember everything:
              </p>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <h3 className="font-bold text-blue-700 mb-2">Box #1: Auditorium</h3>
                  <p className="text-sm text-gray-700">Stores all 450 seats as 0s and 1s</p>
                  <div className="mt-2 font-mono text-xs bg-white p-2 rounded">
                    0 = # (empty)<br />
                    1 = * (taken)
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-xl">
                  <h3 className="font-bold text-green-700 mb-2">Box #2: prices</h3>
                  <p className="text-sm text-gray-700">Stores the 15 row prices</p>
                  <div className="mt-2 font-mono text-xs bg-white p-2 rounded">
                    prices[0] = $10 (Row 1)<br />
                    prices[1] = $12 (Row 2)
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl">
                  <h3 className="font-bold text-purple-700 mb-2">Box #3: total_sales</h3>
                  <p className="text-sm text-gray-700">Keeps adding ticket money</p>
                  <div className="mt-2 font-mono text-xs bg-white p-2 rounded">
                    Starts at $0<br />
                    +$10, +$12, +$15...
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}