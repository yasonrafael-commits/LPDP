export const generateMockData = (type: 'alumni' | 'awardee', count: number) => {
  const sectors = ['Public Policy', 'Education', 'Technology', 'Health', 'Economics', 'Engineering', 'Social Sciences', 'Arts & Culture'];
  const locations = ['Jakarta, Indonesia', 'Bandung, Indonesia', 'Surabaya, Indonesia', 'Yogyakarta, Indonesia', 'Makassar, Indonesia', 'London, UK', 'New York, USA', 'Sydney, Australia', 'Tokyo, Japan', 'Berlin, Germany'];
  const firstNames = ['Budi', 'Siti', 'Aris', 'Dewi', 'Andi', 'Rina', 'Hadi', 'Lestari', 'Eko', 'Wati', 'Fajar', 'Tari', 'Ahmad', 'Putri', 'Reza', 'Ayu'];
  const lastNames = ['Santoso', 'Aminah', 'Pratama', 'Sari', 'Wijaya', 'Kusuma', 'Setiawan', 'Lestari', 'Nugroho', 'Wahyuni', 'Syahputra', 'Pertiwi', 'Hidayat', 'Putri', 'Gunawan', 'Safitri'];
  
  const forms = [
    'Policy Analysis & Regional Regulation Drafting',
    'Global Research Collaboration & Knowledge Transfer',
    'Tech Start-up Founder',
    'Public Health Initiative Leading',
    'Education Reform Consulting',
    'Renewable Energy Project Management',
    'Community Empowerment Program',
    'Economic Development Strategy'
  ];

  const degrees = ['Master (MSc/MA)', 'Doctoral (PhD)'];
  const universities = ['Stanford University', 'MIT', 'Harvard University', 'University of Oxford', 'University of Cambridge', 'University of Melbourne', 'University of Tokyo', 'National University of Singapore', 'Universitas Indonesia', 'Universitas Gadjah Mada', 'Institut Teknologi Bandung'];
  const majors = ['Computer Science', 'Public Policy', 'Public Health', 'Economics', 'Renewable Energy', 'Education', 'Bioengineering', 'Data Science'];

  const data = [];

  for (let i = 0; i < count; i++) {
    const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const id = `${type}-${i + 1}`;
    const initials = `${fName.charAt(0)}${lName.charAt(0)}`;
    const sector = type === 'alumni' ? sectors[Math.floor(Math.random() * sectors.length)] : 'Education & Study';
    const location = locations[Math.floor(Math.random() * locations.length)];
    
    const degree = degrees[Math.floor(Math.random() * degrees.length)];
    const university = universities[Math.floor(Math.random() * universities.length)];
    const major = majors[Math.floor(Math.random() * majors.length)];

    let form = type === 'alumni' ? forms[Math.floor(Math.random() * forms.length)] : `${degree} in ${major} at ${university}`;
    
    let totalYears = type === 'alumni' ? 7 : (degree === 'Doctoral (PhD)' ? 4 : 2); 
    
    // Determine status randomly
    const randStat = Math.random();
    let isCompletedFull = false;
    let isTransition = false;
    let isOverseas = false;
    let isGraduated = false;
    let isCpb = false;

    if (type === 'alumni') {
       if (randStat > 0.8) {
         isCompletedFull = true;
       } else if (randStat > 0.7) {
         isTransition = true;
       } else if (randStat > 0.6) {
         isOverseas = true;
       }
    } else { // awardee
       if (randStat > 0.85) {
         isGraduated = true;
       } else if (randStat > 0.7) {
         isCpb = true; 
       }
    }

    const currentYear = type === 'alumni' 
      ? (isCompletedFull ? totalYears : (isTransition ? 0 : Math.floor(Math.random() * totalYears) + 1))
      : (isGraduated ? totalYears : (isCpb ? 0 : Math.floor(Math.random() * totalYears) + 1));
    
    let statusType = 'active';
    let status = type === 'alumni' ? 'ACTIVE CONTRIBUTION' : 'ACTIVE STUDY';

    if (type === 'alumni') {
      if (isCompletedFull) {
        statusType = 'completed';
        status = 'COMPLETED CONTRIBUTION';
      } else if (isTransition) {
        statusType = 'transition';
        status = 'TRANSITION (PENDING JOB)';
      } else if (isOverseas) {
         statusType = 'overseas';
         status = 'APPROVED OVERSEAS';
      }
    } else {
       if (isGraduated) {
         statusType = 'completed';
         status = 'GRADUATED & READY';
       } else if (isCpb) {
         statusType = 'transition';
         status = `CPB ${degree.split(' ')[0]}`; // CPB Master or CPB Doctoral
       }
    }

    const role = type === 'alumni' ? 'Alumni' : 'Awardee';
    
    let progress = type === 'alumni' ? `${currentYear} / ${totalYears} Years Contrib.` : (isCpb ? 'Pre-Departure' : `${currentYear} / ${totalYears} Years Study`);
    const percent = type === 'alumni' 
      ? Math.round((currentYear / totalYears) * 100) 
      : (isCpb ? 0 : Math.round((currentYear / totalYears) * 100));
      
    // running year
    const runningYear = isTransition ? 'N/A' : (isCompletedFull || isGraduated ? 'Completed' : (isCpb ? 'Preparation' : `${currentYear}${currentYear === 1 ? 'st' : currentYear === 2 ? 'nd' : currentYear === 3 ? 'rd' : 'th'} Year`));
    
    const verification = 'Verified';
    const verificationType = 'verified';
    
    const timeline = [];
    for (let y = 1; y <= totalYears; y++) {
      const isCompleted = y <= currentYear;
      let desc = '';
      if (type === 'alumni') {
        if (isCompleted) {
          desc = `Successfully completed contribution goals for Year ${y}. Activities included strategic implementations within the ${sector} sector to drive societal impact. Officially verified by LPDP alongside stakeholder testimonials.`;
        } else {
          desc = `Upcoming: planned contribution for Year ${y} focusing on expanding ongoing public service and sustainable implementation.`;
        }
      } else {
        if (isCompleted) {
           desc = `Successfully completed academic requirements for Year ${y} of ${degree} in ${major} at ${university}. Maintained high academic standing, completed required coursework, and engaged in relevant research/projects.`;
        } else {
           desc = `Upcoming: planned study milestones for Year ${y} at ${university}, including advanced research and thesis/dissertation milestones.`;
        }
      } 
      
      timeline.push({
        year: `Year ${y}`,
        desc,
        isCompleted,
        evidenceUrl: isCompleted && Math.random() > 0.2 ? `https://picsum.photos/seed/${id}-${y}/600/300` : undefined,
        evidenceTitle: isCompleted ? (type === 'alumni' ? 'Contribution Activity Documentation' : 'Academic Milestones & Activity Photo') : undefined
      });
    }

    data.push({
      id,
      initials,
      name: `${fName} ${lName}`,
      role,
      status, // 'ACTIVE CONTRIBUTION', 'COMPLETED CONTRIBUTION', 'ACTIVE STUDY', 'CPB Master', 'GRADUATED & READY'
      statusType,
      progress,
      percent,
      location,
      sector,
      runningYear,
      form, // either contribution action or "Master in CS at Stanford"
      verification,
      verificationType,
      timeline,
      degree,
      university,
      major,
      lifeStoryMapUrl: `https://example.com/life-story-map-${id}.pdf`
    });
  }

  return data;
};

export const alumniDataList = generateMockData('alumni', 100);
export const awardeeDataList = generateMockData('awardee', 100);
