/* ============================================================
   ELDAN COMPANY LTD — Portfolio JavaScript
   Handles: Filter buttons, modal lightbox, project detail display
   ============================================================ */

(function() {
  'use strict';

  /* ── Filter Logic ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      portfolioCards.forEach(card => {
        const cat = card.dataset.category;
        const year = card.dataset.year;
        const match = filter === 'all' || cat === filter || year === filter;
        card.style.display = match ? '' : 'none';
        if (match) {
          card.style.animation = 'fade-up 0.4s ease forwards';
        }
      });
    });
  });

  /* ── Project Modal ── */
  const projects = {
    1: {
      title: "Bahati Water Supply",
      category: "Infrastructure",
      client: "Nakuru County Government",
      year: "2023",
      budget: "KES 450 Million",
      status: "completed",
      rating: 5,
      testimonial: "Eldan demonstrated exceptional technical capability and community engagement during the Bahati water project.",
      description: "Construction of a high-capacity water treatment plant and 30km distribution network serving 50,000 residents in the Bahati sub-county. This project has significantly improved local access to clean water.",
      highlights: ["Water Treatment Plant", "30km Pipeline Network", "Clean Energy Integration", "50,000 Beneficiaries"],
      challenge: "Vast rural area with limited access to reliable clean water sources leading to health and economic stagnation.",
      solution: "Implemented a state-of-the-art treatment facility powered by solar energy and an extensive gravity-fed distribution network.",
      results: "100% access to clean water in the target zone, reduced water-borne diseases by 60%, and improved local agricultural productivity.",
      img: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1200"
    },
    2: {
      title: "Naivasha Sewerage Construction",
      category: "Infrastructure",
      client: "Naivasha Municipal Board",
      year: "2024",
      budget: "KES 600 Million",
      status: "completed",
      rating: 4.8,
      testimonial: "A vital infrastructure upgrade delivered on time and significantly ahead of quality benchmarks.",
      description: "Modernization and expansion of the Naivasha urban sewerage system, including eco-friendly waste processing facilities and recycled water systems for industrial use.",
      highlights: ["Eco-friendly Processing", "Urban Expansion Support", "Recycled Water System", "Modern Infrastructure"],
      challenge: "Rapid urban growth outstripping the capacity of legacy sanitation systems, threatening environmental health in Naivasha.",
      solution: "Constructed high-capacity sewage treatment lines and a bio-waste plant that converts waste into high-quality fertilizer.",
      results: "Improved sanitation for 80,000 residents and provided a sustainable source of recycled water for local flower farms.",
      img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200"
    },
    3: {
      title: "Mombasa Port Modernization",
      category: "Infrastructure",
      client: "Kenya Ports Authority",
      year: "2023",
      budget: "KES 3.2 Billion",
      status: "completed",
      rating: 5,
      testimonial: "The digital integration handled by Eldan has revolutionized our container tracking efficiency.",
      description: "Comprehensive modernization of cargo handling facilities including new container cranes, digital port management systems, and expanded container storage areas.",
      highlights: ["35% Capacity Increase", "New Container Cranes", "Digital Port Management", "Efficient Operations"],
      challenge: "Aging infrastructure and manual processes limiting port throughput at East Africa's busiest container port.",
      solution: "Installation of modern container cranes, implementation of digital terminal management, and infrastructure upgrades to berths and storage areas.",
      results: "35% increase in port capacity, 28% improvement in vessel turnaround time, supporting Kenya's growing trade volumes.",
      img: "https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&q=80&w=1200"
    },
    4: {
      title: "County Government Headquarters",
      category: "Infrastructure",
      client: "Kisumu County Government",
      year: "2024",
      budget: "KES 1.2 Billion",
      status: "ongoing",
      rating: 5,
      testimonial: "A landmark building that reflects our vision for Kisumu, thanks to Eldan's architectural precision.",
      description: "Construction of a modern 12-story county government headquarters featuring sustainable design, energy-efficient systems, and state-of-the-art workspace for 800+ county staff.",
      highlights: ["12 Stories", "Green Building Certification", "Energy Efficient Systems", "Modern Workspace"],
      challenge: "Creating a modern, sustainable government headquarters that meets LEED standards while remaining functional and cost-effective.",
      solution: "Green building design with solar panels, rainwater harvesting, efficient HVAC systems, and smart building management.",
      results: "Ongoing — foundation and structure complete. Expected to cut government's energy costs by 40% upon completion.",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
    },
    5: {
      title: "Nakuru Road Grading",
      category: "Infrastructure",
      client: "Nakuru County Government",
      year: "2022",
      budget: "KES 180 Million",
      status: "completed",
      rating: 4.9,
      testimonial: "Farmers in our sub-county can finally transport produce to markets without the fear of impassable roads.",
      description: "Extensive road grading and drainage improvements over 100km of rural roads to improve access for farming communities and facilitate transport of produce.",
      highlights: ["100km Road Grading", "Advanced Drainage Systems", "Rural Market Access", "All-Weather Connectivity"],
      challenge: "Seasonal rains rendering rural access roads impassable for farmers, leading to significant post-harvest losses.",
      solution: "Systematic grading and gravelling of critical corridors with reinforced concrete culverts to withstand extreme weather.",
      results: "Improved transport efficiency by 70%, allowing farmers to reach markets year-round and boosting local trade.",
      img: "https://images.unsplash.com/photo-1508459855340-fb63ac591728?auto=format&fit=crop&q=80&w=1200"
    },
    6: {
      title: "School Construction",
      category: "Infrastructure",
      client: "Ministry of Education",
      year: "2021",
      budget: "KES 120 Million",
      status: "completed",
      rating: 5,
      testimonial: "The digital classrooms and lab capacity provided by Eldan have set a new standard for our local schools.",
      description: "Construction of 20 modern classrooms and science laboratories across three primary schools in Nakuru County, enhancing the digital learning environment.",
      highlights: ["20 Modern Classrooms", "Science Laboratories", "Solar Powered Labs", "Sustainable Materials"],
      challenge: "Overcrowded facilities and lack of specialized science labs affecting the quality of education in rural sub-counties.",
      solution: "Build modular, high-durability school blocks with integrated labs and digital learning infrastructure.",
      results: "Increased student capacity by 800 and provided modern science facilities for five neighboring schools to share.",
      img: "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80&w=1200"
    },
    7: {
      title: "Nyandarua Integrated Surveillance",
      category: "Security",
      client: "Nyandarua County Security Council",
      year: "2023",
      budget: "KES 280 Million",
      status: "completed",
      rating: 5,
      testimonial: "The surveillance grid installed by Eldan has significantly improved response times for our local security teams.",
      description: "Implementation of a comprehensive urban surveillance network across three major centers, featuring high-definition thermal imaging, automatic plate recognition, and a centralized command center.",
      highlights: ["Thermal Imaging Grid", "License Plate Recognition", "Centralized Command Center", "100km Fiber Optic Loop"],
      challenge: "Rising security incidents in expanding urban centers with limited real-time monitoring capabilities.",
      solution: "Deployed a high-speed fiber-optic network connecting 200+ smart cameras to a state-of-the-art monitoring hub.",
      results: "45% reduction in petty crime and 30% improvement in emergency response coordination since launch.",
      img: "https://images.unsplash.com/photo-1557597774-9d2739f85a76?auto=format&fit=crop&q=80&w=1200"
    }
  };

  window.openProjectModal = function(id) {
    const project = projects[id];
    if (!project) return;
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    const statusBadge = project.status === 'completed'
      ? '<span class="badge badge-open"><span class="badge-dot"></span>Completed</span>'
      : '<span class="badge badge-ongoing"><span class="badge-dot"></span>Ongoing</span>';

    modal.querySelector('#modal-title').textContent = project.title;
    
    // Generate star rating HTML
    const fullStars = Math.floor(project.rating);
    const hasHalfStar = project.rating % 1 !== 0;
    let starsHtml = '';
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        starsHtml += '<span style="color:var(--color-gold);">★</span>';
      } else if (i === fullStars && hasHalfStar) {
        starsHtml += '<span style="color:var(--color-gold);position:relative;display:inline-block;">★<span style="position:absolute;left:0;top:0;width:50%;overflow:hidden;color:var(--color-gold);">★</span></span>';
      } else {
        starsHtml += '<span style="color:var(--color-light-gray);">★</span>';
      }
    }

    modal.querySelector('#modal-body').innerHTML = `
      <div style="display:grid;grid-template-columns:1fr;gap:24px;">
        <div style="position:relative;">
          <img src="${project.img}" alt="${project.title}" style="width:100%;height:320px;object-fit:cover;border-radius:12px;">
          <div style="position:absolute;bottom:16px;left:16px;background:rgba(10,25,47,0.85);padding:8px 16px;border-radius:8px;backdrop-filter:blur(4px);display:flex;align-items:center;gap:8px;">
            <div style="font-size:18px;">${starsHtml}</div>
            <div style="color:white;font-weight:700;font-size:15px;">${project.rating}/5</div>
          </div>
        </div>
        
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;">
          <div style="background:var(--color-off-white);border-radius:8px;padding:12px;border:1px solid rgba(0,0,0,0.05);">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--color-gray);margin-bottom:4px;">Category</div>
            <div style="font-weight:600;font-size:14px;">${project.category}</div>
          </div>
          <div style="background:var(--color-off-white);border-radius:8px;padding:12px;border:1px solid rgba(0,0,0,0.05);">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--color-gray);margin-bottom:4px;">Year</div>
            <div style="font-weight:600;font-size:14px;">${project.year}</div>
          </div>
          <div style="background:var(--color-off-white);border-radius:8px;padding:12px;border:1px solid rgba(0,0,0,0.05);">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--color-gray);margin-bottom:4px;">Budget</div>
            <div style="font-weight:600;font-size:14px;">${project.budget}</div>
          </div>
          <div style="background:var(--color-off-white);border-radius:8px;padding:12px;border:1px solid rgba(0,0,0,0.05);">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--color-gray);margin-bottom:4px;">Status</div>
            <div>${statusBadge}</div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:3fr 2fr;gap:32px;">
          <div>
            <h3 style="font-size:20px;margin-bottom:12px;color:var(--color-deep-navy);">Project Narrative</h3>
            <p style="color:var(--color-gray);line-height:1.8;font-size:15px;">${project.description}</p>
            
            <div style="margin-top:24px;border-left:4px solid var(--color-gold);padding-left:20px;font-style:italic;">
              <p style="font-size:16px;color:var(--color-deep-navy);line-height:1.6;margin-bottom:8px;">"${project.testimonial}"</p>
              <footer style="font-size:13px;font-weight:700;color:var(--color-gray);">— Verified Client Review</footer>
            </div>
          </div>
          
          <div style="background:var(--color-off-white);border-radius:16px;padding:24px;height:fit-content;border:1px solid rgba(0,0,0,0.05);">
             <div style="font-size:12px;font-weight:700;color:var(--color-primary);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Lead Agency</div>
             <div style="font-weight:700;color:var(--color-deep-navy);font-size:18px;margin-bottom:20px;line-height:1.3;">${project.client}</div>
             
             <h4 style="font-size:14px;margin-bottom:12px;color:var(--color-royal-blue);text-transform:uppercase;letter-spacing:1px;">Key Milestones</h4>
             <ul style="list-style:none;padding:0;margin:0;">
                ${project.highlights.map(h => `<li style="font-size:14px;color:var(--color-gray);margin-bottom:8px;display:flex;align-items:center;gap:10px;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                  ${h}
                </li>`).join('')}
             </ul>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;border-top:1px solid var(--color-off-white);padding-top:24px;">
          <div>
            <h4 style="font-size:16px;margin-bottom:10px;color:var(--color-deep-navy);">The Challenge</h4>
            <p style="font-size:14px;color:var(--color-gray);line-height:1.7;">${project.challenge}</p>
          </div>
          <div>
            <h4 style="font-size:16px;margin-bottom:10px;color:var(--color-deep-navy);">Our Solution</h4>
            <p style="font-size:14px;color:var(--color-gray);line-height:1.7;">${project.solution}</p>
          </div>
        </div>

        <div style="background:var(--color-primary);border-radius:12px;padding:24px;color:white;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <h4 style="font-size:18px;margin-bottom:4px;color:white;">Final Deliverable</h4>
            <p style="font-size:15px;color:rgba(255,255,255,0.85);margin:0;">${project.results}</p>
          </div>
          <div style="text-align:right;">
             <div style="font-size:12px;text-transform:uppercase;opacity:0.8;margin-bottom:4px;">Project ROI</div>
             <div style="font-size:24px;font-weight:700;color:var(--color-gold);">100% Impact</div>
          </div>
        </div>

        <div style="display:flex;gap:16px;flex-wrap:wrap;justify-content:center;margin-top:8px;">
          <a href="contact.html" class="btn btn-gold btn-lg" style="min-width:200px;">Request Similar Project</a>
          <a href="#" class="btn btn-outline-navy btn-lg" style="min-width:200px;" onclick="alert('PDF download would be available in production.');return false;">
            Download Case Study
          </a>
        </div>
      </div>
    `;

    window.openModal('project-modal');
  };

})();
