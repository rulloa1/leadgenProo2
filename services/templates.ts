
export const REAL_ESTATE_PREMIUM = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Luxury Living | Real Estate</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&family=Playfair+Display:ital,wght@0,700;1,700&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #0f172a;
            --accent: #c5a059;
            --glass: rgba(255, 255, 255, 0.03);
            --glass-border: rgba(255, 255, 255, 0.1);
        }
        body { font-family: 'Inter', sans-serif; background-color: #f8fafc; color: var(--primary); }
        .playfair { font-family: 'Playfair Display', serif; }
        
        .hero-gradient {
            background: linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.3)), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80');
            background-size: cover;
            background-position: center;
        }

        .glass-card {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.3);
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
        }

        .premium-border {
            border-bottom: 2px solid var(--accent);
            width: 40px;
        }

        .nav-link { position: relative; }
        .nav-link::after {
            content: '';
            position: absolute;
            bottom: -4px;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--accent);
            transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }

        .btn-premium {
            background: var(--accent);
            color: white;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .btn-premium:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px -10px var(--accent);
            filter: brightness(1.1);
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div class="text-2xl font-black tracking-tighter playfair">LUXE<span class="text-[#c5a059]">ESTATES</span></div>
            <nav class="hidden md:flex gap-10">
                <a href="#" class="nav-link text-sm font-semibold uppercase tracking-widest text-slate-600">Residences</a>
                <a href="#" class="nav-link text-sm font-semibold uppercase tracking-widest text-slate-600">Virtual Tours</a>
                <a href="#" class="nav-link text-sm font-semibold uppercase tracking-widest text-slate-600">Concierge</a>
            </nav>
            <div class="flex items-center gap-6">
                <span class="text-sm font-bold text-slate-900 hidden sm:block">CALL US: [BUSINESS_PHONE]</span>
                <button class="btn-premium px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest">Inquire Now</button>
            </div>
        </div>
    </header>

    <!-- Hero -->
    <section class="h-screen hero-gradient flex items-center justify-center pt-20 px-6">
        <div class="text-center max-w-4xl">
            <span class="text-[#c5a059] font-black uppercase tracking-[0.4em] text-xs mb-6 block animate-pulse">Exquisite Properties</span>
            <h1 class="playfair text-5xl md:text-8xl text-white leading-tight mb-8">Elegance in Every <span class="italic">Detail.</span></h1>
            <p class="text-slate-300 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
                Discover a collection of the world's most prestigious residences, curated for those who demand nothing but the extraordinary.
            </p>
            <div class="bg-white p-2 rounded-full shadow-2xl max-w-xl mx-auto flex">
                <input type="text" placeholder="Search by city or neighborhood..." class="flex-1 px-6 py-3 rounded-full outline-none text-slate-800">
                <button class="btn-premium px-8 py-3 rounded-full font-black text-sm uppercase tracking-widest">Explore</button>
            </div>
        </div>
    </section>

    <!-- Featured Listings -->
    <section class="py-24 max-w-7xl mx-auto px-6">
        <div class="flex items-end justify-between mb-16">
            <div>
                <div class="premium-border mb-4"></div>
                <h2 class="playfair text-4xl md:text-5xl">Featured Residences</h2>
            </div>
            <a href="#" class="text-sm font-black uppercase tracking-widest text-[#c5a059] border-b-2 border-[#c5a059]/30 pb-1">View Collection</a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
            <!-- Property Card 1 -->
            <div class="group cursor-pointer">
                <div class="relative h-[450px] overflow-hidden rounded-3xl mb-6 shadow-xl">
                    <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute top-6 left-6 glass-card px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest">For Sale</div>
                    <div class="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h3 class="playfair text-2xl mb-2 text-slate-900">The Obsidian Villa</h3>
                        <p class="text-sm text-slate-600 mb-4 font-medium uppercase tracking-widest">Miami Beach, FL</p>
                        <div class="flex justify-between items-center pt-4 border-t border-slate-200">
                            <span class="text-[#c5a059] font-black tracking-tighter text-xl">$12,450,000</span>
                            <div class="flex gap-3 text-xs font-bold text-slate-500">
                                <span>4 BD</span> • <span>6 BA</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Property Card 2 -->
            <div class="group cursor-pointer">
                <div class="relative h-[450px] overflow-hidden rounded-3xl mb-6 shadow-xl">
                    <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute top-6 left-6 glass-card px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest">Featured</div>
                    <div class="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h3 class="playfair text-2xl mb-2 text-slate-900">Marble Heights</h3>
                        <p class="text-sm text-slate-600 mb-4 font-medium uppercase tracking-widest">Coral Gables, FL</p>
                        <div class="flex justify-between items-center pt-4 border-t border-slate-200">
                            <span class="text-[#c5a059] font-black tracking-tighter text-xl">$8,900,000</span>
                            <div class="flex gap-3 text-xs font-bold text-slate-500">
                                <span>5 BD</span> • <span>5 BA</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Property Card 3 -->
            <div class="group cursor-pointer">
                <div class="relative h-[450px] overflow-hidden rounded-3xl mb-6 shadow-xl">
                    <img src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute top-6 left-6 glass-card px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest">New Entry</div>
                    <div class="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h3 class="playfair text-2xl mb-2 text-slate-900">Azure Peninsula</h3>
                        <p class="text-sm text-slate-600 mb-4 font-medium uppercase tracking-widest">Star Island, FL</p>
                        <div class="flex justify-between items-center pt-4 border-t border-slate-200">
                            <span class="text-[#c5a059] font-black tracking-tighter text-xl">$18,200,000</span>
                            <div class="flex gap-3 text-xs font-bold text-slate-500">
                                <span>7 BD</span> • <span>9 BA</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Virtual Tour Section -->
    <section class="bg-slate-900 py-32 px-6">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
            <div class="md:w-1/2">
                <div class="premium-border mb-8"></div>
                <h2 class="playfair text-white text-4xl md:text-6xl mb-8 leading-tight">Step Inside Your <br><span class="italic text-[#c5a059]">Future Legacy.</span></h2>
                <p class="text-slate-400 text-lg mb-12 font-light leading-relaxed">
                    Experience our properties like never before with high-definition 3D virtual tours. Walk through every room from the comfort of your home.
                </p>
                <div class="space-y-6">
                    <div class="flex items-center gap-6 group cursor-pointer">
                        <div class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-[#c5a059] group-hover:border-[#c5a059] transition-all">01</div>
                        <span class="text-white font-bold uppercase tracking-widest">Master Suites</span>
                    </div>
                    <div class="flex items-center gap-6 group cursor-pointer">
                        <div class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-[#c5a059] group-hover:border-[#c5a059] transition-all">02</div>
                        <span class="text-white font-bold uppercase tracking-widest">Gourmet Kitchens</span>
                    </div>
                    <div class="flex items-center gap-6 group cursor-pointer">
                        <div class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-[#c5a059] group-hover:border-[#c5a059] transition-all">03</div>
                        <span class="text-white font-bold uppercase tracking-widest">Private Spas</span>
                    </div>
                </div>
            </div>
            <div class="md:w-1/2 relative group">
                <div class="h-[600px] w-full rounded-[40px] overflow-hidden shadow-2xl">
                    <img src="https://images.unsplash.com/photo-1600607687960-4a2279177051?auto=format&fit=crop&w=1000&q=80" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-all flex items-center justify-center">
                        <div class="w-24 h-24 rounded-full bg-white flex items-center justify-center text-slate-900 shadow-2xl animate-bounce">
                             <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.75a16,16,0,0,1-24.32-13.51V40a16,16,0,0,1,24.32-13.51L232.4,114.49A15.74,15.74,0,0,1,240,128Z"></path></svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Agent Profile -->
    <section class="py-24 max-w-7xl mx-auto px-6">
        <div class="bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
            <div class="md:w-2/5 h-[500px] md:h-auto">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700">
            </div>
            <div class="md:w-3/5 p-12 md:p-24 flex flex-col justify-center">
                <div class="premium-border mb-6"></div>
                <span class="text-sm font-black text-slate-400 uppercase tracking-widest mb-2 block">Principal Broker</span>
                <h2 class="playfair text-4xl md:text-5xl mb-8">[CONTACT_NAME]</h2>
                <p class="text-slate-600 text-lg mb-10 font-light italic leading-relaxed">
                    "Luxury is not a price point, it is a service standard. We specialize in finding the perfect backdrop for your most cherished moments."
                </p>
                <div class="flex gap-10">
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Direct Dial</p>
                        <p class="font-bold text-slate-900">[BUSINESS_PHONE]</p>
                    </div>
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Email</p>
                        <p class="font-bold text-slate-900">[BUSINESS_EMAIL]</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Form -->
    <section class="py-32 bg-slate-50 border-t border-slate-200">
        <div class="max-w-3xl mx-auto px-6 text-center">
            <h2 class="playfair text-4xl md:text-6xl mb-6">Secure Your Viewing</h2>
            <p class="text-slate-500 mb-16 font-light">Confidential consultations available by appointment.</p>
            <form class="space-y-8">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <input type="text" placeholder="Full Name" class="w-full bg-transparent border-b-2 border-slate-200 py-4 outline-none focus:border-[#c5a059] transition-all font-medium">
                    <input type="email" placeholder="Email Address" class="w-full bg-transparent border-b-2 border-slate-200 py-4 outline-none focus:border-[#c5a059] transition-all font-medium">
                </div>
                <textarea placeholder="Tell us about your property requirements..." rows="4" class="w-full bg-transparent border-b-2 border-slate-200 py-4 outline-none focus:border-[#c5a059] transition-all font-medium resize-none"></textarea>
                <button class="btn-premium w-full py-6 rounded-full font-black text-lg uppercase tracking-widest shadow-2xl">Send Inquiry</button>
            </form>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-white py-12 border-t border-slate-100">
        <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div class="text-2xl font-black tracking-tighter playfair">LUXE<span class="text-[#c5a059]">ESTATES</span></div>
            <p class="text-slate-400 text-sm font-medium">© 2025 [BUSINESS_NAME] Luxury Real Estate. All rights reserved.</p>
            <div class="flex gap-6 text-slate-400">
                <a href="#" class="hover:text-slate-900">Instagram</a>
                <a href="#" class="hover:text-slate-900">LinkedIn</a>
                <a href="#" class="hover:text-slate-900">Privay Policy</a>
            </div>
        </div>
    </footer>
</body>
</html>
`;
