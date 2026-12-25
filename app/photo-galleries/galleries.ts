export type Photo = {
  file: string;
  caption: string;
  /** Optional: which part stays visible in the cropped preview, "horizontal vertical". */
  focus?: string;
  /** Optional: "contain" shows the whole photo in the preview instead of cropping it. */
  fit?: "contain";
};

export type Gallery = {
  /** Page address (/photo-galleries/<slug>) and image folder (public/images/gallery/<slug>). */
  slug: string;
  title: string;
  subtitle?: string;
  /** The photo shown on the Photo Galleries page. */
  cover: string;
  photos: Photo[];
};

/* ------------------------------------------------------------------------------------------
 * EDIT HERE to change captions or add photos.
 *   Add a photo: put the file in public/images/gallery/<slug>/ and add one line to its list.
 *   Photos are shown, and numbered, in the order listed.
 *   Add a gallery: add a block here, list it in GALLERIES at the bottom, and copy
 *   uci/page.tsx into a new folder named after the slug.
 * ---------------------------------------------------------------------------------------- */
export const hometown: Gallery = {
  slug: "hometown",
  title: "Hometown",
  cover: "home-08-zhenbo-luan.jpg",
  photos: [
    { file: "home-01-starting-school.jpg", caption: "Starting school" },
    {
      file: "home-02-childhood-friends.jpg",
      caption: "With Kegang Ma, Ruitang Wang, and Jianguo Chang",
    },
    {
      file: "home-03-move-to-jiazhen.jpg",
      caption: "After moving to Jiazhen",
      fit: "contain",
    },
    { file: "home-04-weixian-zhang.jpg", caption: "With Weixian Zhang" },
    { file: "home-05-old-family-1.jpg", caption: "Family at the old home" },
    { file: "home-06-old-family-home.jpg", caption: "At the old family home" },
    {
      file: "home-07-zengmin-gong-kegang-ma.jpg",
      caption: "With Zengmin Gong and Kegang Ma",
    },
    { file: "home-08-zhenbo-luan.jpg", caption: "With Zhenbo Luan" },
    {
      file: "home-09-peiming-wang-peilong-duan.jpg",
      caption: "With Peiming Wang and Peilong Duan",
    },
    {
      file: "home-10-old-family-2.jpg",
      caption: "Family meal at the old home",
    },
    { file: "home-11-mom-and-i.jpg", caption: "Mom and I" },
    { file: "home-12-parents.jpg", caption: "My parents", focus: "50% 30%" },
    { file: "home-13-family.jpg", caption: "Family photo at home" },
    {
      file: "home-14-big-family.jpg",
      caption: "Extended family gathering, February 14, 2002",
    },
    { file: "home-15-liaocheng.jpg", caption: "With friends in Liaocheng" },
  ],
};

export const shandong: Gallery = {
  slug: "shandong",
  title: "Shandong Medical University",
  subtitle:
    "Seven-year medical program (first two years at Shandong University), bachelor's and master's degrees",
  cover: "smu-11-graduation-classmates.jpg",
  photos: [
    {
      file: "smu-01-portrait.jpg",
      caption: "Student portrait",
      fit: "contain",
    },
    {
      file: "smu-15-medical-class-1992.jpg",
      caption: "Military training with classmates, 1992",
      focus: "0% 50%",
    },
    {
      file: "smu-16-class-1993.jpg",
      caption: "With classmates at the Shandong University gate, 1993",
    },
    {
      file: "smu-02-medical-class-1994.jpg",
      caption:
        "Completing the first two years at Shandong University, June 24, 1994",
    },
    {
      file: "smu-03-classmates-campus.jpg",
      caption: "With classmates at Shandong Medical University",
    },
    { file: "smu-04-classmates-garden.jpg", caption: "Classmates in summer" },
    { file: "smu-05-classmates-autumn.jpg", caption: "Classmates in autumn" },
    {
      file: "smu-06-chengziya-museum.jpg",
      caption: "Class trip to the Chengziya Ruins Museum",
    },
    {
      file: "smu-07-sports-field.jpg",
      caption: "With classmates on the sports field",
    },
    {
      file: "smu-08-mountaintop.jpg",
      caption: "With classmates on Mount Tai",
      focus: "90% 50%",
    },
    {
      file: "smu-09-graduation.jpg",
      caption: "Graduation day",
      focus: "50% 31%",
    },
    {
      file: "smu-10-graduation-portrait.jpg",
      caption: "Graduation portrait",
      focus: "50% 15%",
    },
    {
      file: "smu-11-graduation-classmates.jpg",
      caption: "Graduation day with classmates",
    },
    {
      file: "smu-12-reunion-a.jpg",
      caption: "Reunion with classmates in Jinan",
    },
    {
      file: "smu-13-reunion-b.jpg",
      caption: "Reunion with classmates in Jinan",
    },
    { file: "smu-14-hot-pot.jpg", caption: "With classmate Dr. Zengjun Li" },
    {
      file: "smu-17-shanghai.jpg",
      caption: "With the bronze lion on the Bund, Shanghai",
    },
  ],
};

export const sjtu: Gallery = {
  slug: "sjtu",
  title: "Shanghai Jiaotong University (Shanghai Second Medical University)",
  cover: "sju-022.jpg",
  photos: [
    { file: "sju-001.jpg", caption: "Coconut palms, Hainan" },
    {
      file: "sju-002.jpg",
      caption: "On a chain bridge in the woods",
      focus: "50% 35%",
    },
    { file: "sju-003.jpg", caption: "Pagoda and autumn leaves" },
    { file: "sju-004.jpg", caption: "On the boat" },
    { file: "sju-005.jpg", caption: "Playing cards in the ship cabin" },
    { file: "sju-006.jpg", caption: "Among the trees" },
    { file: "sju-007.jpg", caption: "On the rocky shore" },
    { file: "sju-008.jpg", caption: "Group photo on Mount Putuo" },
    { file: "sju-009.jpg", caption: "By the lotus pond, Mount Putuo" },
    { file: "sju-010.jpg", caption: "Feeding a deer, Hainan" },
    { file: "sju-011.jpg", caption: "In traditional costume, Hainan" },
    { file: "sju-012.jpg", caption: "Dinner with friends" },
    { file: "sju-013.jpg", caption: "With a friend" },
    { file: "sju-014.jpg", caption: "People's Square, Shanghai" },
    { file: "sju-015.jpg", caption: "The Bund, Shanghai" },
    { file: "sju-016.jpg", caption: "Picnic on the grass" },
    { file: "sju-017.jpg", caption: "With friends on the chain bridge" },
    { file: "sju-018.jpg", caption: "With friends in a water town" },
    { file: "sju-019.jpg", caption: "With friends at West Lake, Hangzhou" },
    { file: "sju-020.jpg", caption: "A break by West Lake, Hangzhou" },
    { file: "sju-021.jpg", caption: "At the PhD dissertation defense" },
    {
      file: "sju-022.jpg",
      caption:
        "PhD dissertation defense, Shanghai Institute of Hypertension, 2002",
    },
    { file: "sju-023.jpg", caption: "With friends on the chain bridge" },
    {
      file: "sju-024.jpg",
      caption: "Presenting at the PhD dissertation defense",
    },
    { file: "sju-025.jpg", caption: "After the PhD dissertation defense" },
    {
      file: "sju-026.jpg",
      caption: "Graduation day, Shanghai Institute of Hypertension",
    },
    { file: "sju-027.jpg", caption: "Graduation day with a classmate" },
    { file: "sju-028.jpg", caption: "Graduation day with classmates" },
    { file: "sju-029.jpg", caption: "Graduation day at the institute" },
    {
      file: "sju-030.jpg",
      caption: "Graduation day, Shanghai Institute of Hypertension",
    },
    { file: "sju-031.jpg", caption: "Dr. Aijun Sun", focus: "50% 44%" },
    { file: "sju-032.jpg", caption: "At the beach" },
    { file: "sju-033.jpg", caption: "Dr. Guangwu Xu", focus: "50% 25%" },
    {
      file: "sju-034.jpg",
      caption: "SCAPE 9th Annual Conference, San Gabriel, California, 2023",
      focus: "50% 35%",
    },
    { file: "sju-035.jpg", caption: "With colleagues in New Orleans" },
    { file: "sju-036.jpg", caption: "Dr. Lu Wang" },
    {
      file: "sju-037.jpg",
      caption: "PhD graduation portrait",
      focus: "50% 8%",
    },
  ],
};

export const sph: Gallery = {
  slug: "sph",
  title: "Shandong Provincial Hospital",
  cover: "sph-05-fever-clinic-2003.jpg",
  photos: [
    { file: "sph-01-portrait.jpg", caption: "Portrait", fit: "contain" },
    { file: "sph-02-dr-tongbao-liu.jpg", caption: "With Dr. Tongbao Liu" },
    {
      file: "sph-03-fever-clinic-dr-yongle-sun.jpg",
      caption: "At the fever clinic with Dr. Yongle Sun, 2003",
    },
    {
      file: "sph-04-hospital-hallway.jpg",
      caption: "In the fever clinic hallway, 2003",
    },
    {
      file: "sph-05-fever-clinic-2003.jpg",
      caption: "Working at the fever clinic, 2003",
    },
    {
      file: "sph-06-registration-desk.jpg",
      caption: "At the fever clinic registration desk, 2003",
    },
    {
      file: "sph-07-window-of-the-world-1.jpg",
      caption: "Window of the World, Shenzhen",
    },
    { file: "sph-08-lakeside-palms.jpg", caption: "By the lake, Shenzhen" },
    {
      file: "sph-09-window-of-the-world-2.jpg",
      caption: "Niagara Falls replica, Window of the World, Shenzhen",
    },
    {
      file: "sph-10-slender-west-lake-1.jpg",
      caption: "Five-Pavilion Bridge, Slender West Lake, Yangzhou",
    },
    {
      file: "sph-11-slender-west-lake-2.jpg",
      caption: "Twenty-Four Bridge, Slender West Lake, Yangzhou",
    },
    {
      file: "sph-12-garden-bridge.jpg",
      caption: "With colleagues on a bridge in Yangzhou",
    },
    { file: "sph-13-jinan.jpg", caption: "By the water in Jinan" },
    {
      file: "sph-14-quancheng-plaza.jpg",
      caption: "Family at Quancheng Square, Jinan",
    },
  ],
};

export const ucsd: Gallery = {
  slug: "ucsd",
  title: "University of California, San Diego",
  cover: "ucsd-29-empire-state-building.jpg",
  photos: [
    { file: "ucsd-01-dr-dan-oconnor-1.jpg", caption: "Dr. Dan O'Connor" },
    {
      file: "ucsd-02-dr-dan-oconnor-2.jpg",
      caption:
        "With Dr. Dan O'Connor and Dr. Jose Pablo Miramontes-Gonzalez in the lab",
    },
    {
      file: "ucsd-03-dr-dan-oconnor-3.jpg",
      caption: "With Dr. Dan O'Connor and a lab friend",
    },
    {
      file: "ucsd-04-dr-pablo.jpg",
      caption: "With Dr. Jose Pablo Miramontes-Gonzalez in the lab",
    },
    { file: "ucsd-05-lab-friends-6.jpg", caption: "With lab friends" },
    { file: "ucsd-06-lab-friends-5.jpg", caption: "With lab friends" },
    { file: "ucsd-07-lab-friends-3.jpg", caption: "Lunch with lab friends" },
    { file: "ucsd-08-lab-friends-1.jpg", caption: "With a lab friend" },
    { file: "ucsd-09-lab-friends-2.jpg", caption: "Dinner with a lab friend" },
    { file: "ucsd-10-dr-wei-wang.jpg", caption: "With Dr. Wei Wang" },
    {
      file: "ucsd-11-lab-friends-4.jpg",
      caption: "With a lab friend",
      focus: "50% 62%",
    },
    {
      file: "ucsd-12-kellie-oconnor.jpg",
      caption: "Birthday celebration with Kellie O'Connor",
    },
    { file: "ucsd-13-san-diego-utc.jpg", caption: "UTC, San Diego" },
    {
      file: "ucsd-14-coronado.jpg",
      caption: "Coronado, with the San Diego skyline",
    },
    {
      file: "ucsd-15-old-town.jpg",
      caption: "Old Town, San Diego",
      focus: "50% 16%",
    },
    {
      file: "ucsd-16-san-diego-zoo.jpg",
      caption: "San Diego Zoo",
      focus: "50% 31%",
    },
    {
      file: "ucsd-17-playground.jpg",
      caption: "At the playground",
      focus: "50% 36%",
    },
    { file: "ucsd-18-julian-1.jpg", caption: "Julian, California" },
    {
      file: "ucsd-19-julian-2.jpg",
      caption: "Family trip to Julian, California",
    },
    { file: "ucsd-20-dennys-restaurant.jpg", caption: "Denny's restaurant" },
    {
      file: "ucsd-21-stanford-1.jpg",
      caption: "Hoover Tower, Stanford University",
    },
    {
      file: "ucsd-22-stanford-2.jpg",
      caption: "Memorial Church, Stanford University",
    },
    {
      file: "ucsd-23-stanford-3.jpg",
      caption: "Inside Memorial Church, Stanford University",
    },
    {
      file: "ucsd-24-stanford-4.jpg",
      caption: "In front of Memorial Church, Stanford University",
    },
    {
      file: "ucsd-25-stanford-5.jpg",
      caption: "With a friend at Stanford University",
    },
    {
      file: "ucsd-26-stanford-6.jpg",
      caption: "The Burghers of Calais, Stanford University",
    },
    { file: "ucsd-27-hawaii-1.jpg", caption: "USS Arizona mural, Hawaii" },
    { file: "ucsd-28-hawaii-2.jpg", caption: "USS Arizona mural, Hawaii" },
    {
      file: "ucsd-29-empire-state-building.jpg",
      caption: "Empire State Building, New York",
    },
    { file: "ucsd-30-lab.jpg", caption: "In the lab" },
    {
      file: "ucsd-31-palo-alto-training.jpg",
      caption: "Training in Palo Alto, California",
    },
    { file: "ucsd-32-cttr.jpg", caption: "With colleagues at a CTTR meeting" },
    { file: "ucsd-33-san-diego-bay.jpg", caption: "San Diego Bay" },
    { file: "ucsd-34-birch-aquarium.jpg", caption: "Birch Aquarium, La Jolla" },
    { file: "ucsd-35-safari-park.jpg", caption: "San Diego Zoo Safari Park" },
    {
      file: "ucsd-36-zoo-skyfari.jpg",
      caption: "On the aerial tram, San Diego Zoo",
    },
    {
      file: "ucsd-37-balboa-park.jpg",
      caption: "Christmas at Balboa Park, San Diego",
      focus: "50% 100%",
    },
    {
      file: "ucsd-38-laguna-beach-friends.jpg",
      caption: "With friends in Laguna Beach, June 19, 2011",
    },
    {
      file: "ucsd-39-yosemite.jpg",
      caption: "Camping in Yosemite National Park",
    },
    {
      file: "ucsd-40-golden-gate.jpg",
      caption: "Golden Gate Bridge, San Francisco",
      focus: "50% 38%",
    },
    {
      file: "ucsd-41-grand-canyon.jpg",
      caption: "Grand Canyon National Park, Arizona",
    },
    {
      file: "ucsd-42-phoenix.jpg",
      caption: "Lunch in Phoenix, Arizona",
      focus: "50% 4%",
    },
    {
      file: "ucsd-43-united-nations.jpg",
      caption: "UN Security Council Chamber, New York",
    },
  ],
};

export const uci: Gallery = {
  slug: "uci",
  title: "University of California, Irvine",
  cover: "uci-07-poster-cap17.jpg",
  photos: [
    { file: "uci-01-portrait.jpg", caption: "Portrait", focus: "50% 25%" },
    {
      file: "uci-02-white-coats.jpg",
      caption: "White coats, UC Irvine Health",
    },
    {
      file: "uci-03-pathology-team.jpg",
      caption: "Pathology team, UC Irvine Health",
    },
    {
      file: "uci-04-attendings-residents.jpg",
      caption: "Dr. Andrew E. Rosenberg visit",
    },
    {
      file: "uci-05-multihead-microscope.jpg",
      caption: "Conference at the multi-head microscope, 2015",
    },
    { file: "uci-06-scrubs.jpg", caption: "In scrubs" },
    {
      file: "uci-07-poster-cap17.jpg",
      caption: "Poster at CAP17: myeloid sarcoma of the temporal bone",
    },
    {
      file: "uci-08-poster-ascp.jpg",
      caption: "Poster at ASCP: two cases of PLNTY",
    },
    {
      file: "uci-25-poster-bpll.jpg",
      caption:
        "Poster at ASCP: lymphoplasmacytic lymphoma transforming to B-cell prolymphocytic leukemia",
    },
    {
      file: "uci-26-poster-igf2bp3.jpg",
      caption: "Poster at ASCP: IGF2BP3 expression in cervical cells",
    },
    {
      file: "uci-09-las-vegas.jpg",
      caption: "Dr. John Goldblum",
      focus: "50% 25%",
    },
    {
      file: "uci-10-cleveland-clinic-symposium.jpg",
      caption: "Cleveland Clinic pathology symposium, Las Vegas, January 2020",
    },
    {
      file: "uci-11-dinner-2017-a.jpg",
      caption: "Celebration dinner, June 2017",
    },
    {
      file: "uci-12-dinner-2017-b.jpg",
      caption: "Group photo at the dinner, June 2017",
    },
    { file: "uci-13-dinner-colleagues.jpg", caption: "Dinner with colleagues" },
    { file: "uci-14-dinner-2019.jpg", caption: "Graduation party" },
    { file: "uci-15-beach-bonfire.jpg", caption: "Huntington Beach" },
    { file: "uci-16-halloween.jpg", caption: "Halloween party" },
    { file: "uci-17-yellowstone.jpg", caption: "Yellowstone National Park" },
    {
      file: "uci-18-waterfall.jpg",
      caption: "Zion National Park",
      focus: "50% 52%",
    },
    { file: "uci-19-residents-group.jpg", caption: "Dr. Andrew Folpe visit" },
    { file: "uci-20-uc-walks-2018.jpg", caption: "UC Walks, 2018" },
    {
      file: "uci-21-halloween-hospital-a.jpg",
      caption: "Halloween at the hospital",
    },
    {
      file: "uci-22-halloween-hospital-b.jpg",
      caption: "Halloween with colleagues",
    },
    {
      file: "uci-23-pathology-colleague.jpg",
      caption: "With a pathology colleague",
    },
    {
      file: "uci-24-uci-health-backdrop.jpg",
      caption: "UCI Health and Honda Center, 25th anniversary",
      focus: "50% 36%",
    },
    {
      file: "uci-27-evening-event.jpg",
      caption: "Evening event with colleagues",
    },
    { file: "uci-28-family-snow.jpg", caption: "Family day in the snow" },
    {
      file: "uci-29-graduation-2018-a.jpg",
      caption: "Pathology graduation, June 1, 2018",
    },
    {
      file: "uci-30-graduation-2018-b.jpg",
      caption: "Graduation portrait, June 1, 2018",
      focus: "50% 7%",
    },
    {
      file: "uci-31-graduation-2018-c.jpg",
      caption: "Dr. Neshat Nilforoushan",
      focus: "50% 10%",
    },
    {
      file: "uci-32-graduation-2018-d.jpg",
      caption: "Dr. Behdokht Nowroozizadeh",
      focus: "50% 7%",
    },
    {
      file: "uci-33-graduation-2018-e.jpg",
      caption: "Residents at graduation, June 1, 2018",
    },
    {
      file: "uci-34-graduation-2018-f.jpg",
      caption: "Faculty and residents at graduation, June 1, 2018",
    },
    {
      file: "uci-35-graduation-2018-g.jpg",
      caption: "Department group at graduation, June 1, 2018",
    },
    {
      file: "uci-36-graduation-party-kellie-oconnor.jpg",
      caption: "Graduation party with Kellie O'Connor",
    },
    {
      file: "uci-37-graduation-party-family.jpg",
      caption: "Graduation party",
      focus: "50% 21%",
    },
    {
      file: "uci-38-with-attendings.jpg",
      caption: "With UC Irvine attendings at a conference",
    },
    {
      file: "uci-39-graduation-2019-residency-certificate.jpg",
      caption: "Completing the AP/CP pathology residency, June 7, 2019",
      fit: "contain",
    },
    {
      file: "uci-40-graduation-2019-arquilla-award.jpg",
      caption: "Edward R. Arquilla Award for Excellence in Research, June 2019",
    },
    {
      file: "uci-41-graduation-2019-bostick-award.jpg",
      caption:
        "Warren L. Bostick Award for Excellence in Resident Teaching, June 2019",
    },
    {
      file: "uci-42-graduation-2019-presentation.jpg",
      caption: "Certificate presentation at graduation, June 7, 2019",
    },
    {
      file: "uci-43-graduation-2019-group.jpg",
      caption: "Group photo at graduation, June 7, 2019",
    },
    {
      file: "uci-44-graduation-2019-colleagues.jpg",
      caption: "With colleagues at graduation, June 7, 2019",
    },
    {
      file: "uci-45-graduation-2019-faculty.jpg",
      caption: "At graduation, June 7, 2019",
      focus: "50% 13%",
    },
    {
      file: "uci-46-graduation-2019-family.jpg",
      caption: "With family and colleagues at graduation, June 7, 2019",
    },
    { file: "uci-47-dr-kim-retirement.jpg", caption: "Dr. Kim's retirement" },
    {
      file: "uci-48-halloween-white-coats.jpg",
      caption: "Halloween with colleagues",
      focus: "50% 77%",
    },
    {
      file: "uci-49-san-francisco-csp.jpg",
      caption: "Dinner in San Francisco during the CSP meeting",
    },
    {
      file: "uci-50-san-francisco-bay-bridge.jpg",
      caption: "Bay Bridge, San Francisco",
    },
    {
      file: "uci-51-yellowstone-mammoth.jpg",
      caption: "Mammoth Hot Springs, Yellowstone National Park",
    },
    {
      file: "uci-52-huntington-beach-bonfire.jpg",
      caption: "Bonfire at Huntington Beach",
    },
    {
      file: "uci-53-huntington-beach-john-paul-graff.jpg",
      caption: "With John Paul Graff at Huntington Beach",
      focus: "50% 44%",
    },
  ],
};

export const ucla: Gallery = {
  slug: "ucla",
  title: "University of California, Los Angeles",
  cover: "ucla-02-santa-monica.jpg",
  photos: [
    {
      file: "ucla-01-graduation-2020.jpg",
      caption:
        "Completing the GI and liver pathology fellowship, June 30, 2020",
    },
    { file: "ucla-02-santa-monica.jpg", caption: "At UCLA Santa Monica" },
    {
      file: "ucla-03-dr-cherise-meyerson.jpg",
      caption: "With Dr. Cherise Meyerson",
      focus: "50% 37%",
    },
    {
      file: "ucla-04-dr-guodong-li-dr-fanglin-zhang.jpg",
      caption: "With Dr. Guodong Li and Dr. Fanglin Zhang",
    },
    {
      file: "ucla-05-dr-hanlin-wang-1.jpg",
      caption: "With Dr. Hanlin Wang at Geisinger",
    },
    {
      file: "ucla-06-dr-hanlin-wang-2.jpg",
      caption: "With Dr. Hanlin Wang at Geisinger",
      focus: "50% 47%",
    },
    { file: "ucla-07-campus-1.jpg", caption: "Powell Library, UCLA" },
    { file: "ucla-08-campus-2.jpg", caption: "Glorya Kaufman Hall, UCLA" },
    {
      file: "ucla-09-botanical-garden.jpg",
      caption: "UCLA botanical garden",
      focus: "20% 50%",
    },
    {
      file: "ucla-10-death-valley.jpg",
      caption: "Badwater Basin, Death Valley National Park",
    },
    {
      file: "ucla-11-housestaff-2019.jpg",
      caption: "UCLA Pathology and Laboratory Medicine housestaff, July 2019",
    },
    {
      file: "ucla-12-pathology-2019.jpg",
      caption:
        "UCLA Department of Pathology and Laboratory Medicine, July 2019",
    },
  ],
};

export const postTraining: Gallery = {
  slug: "post-training",
  title: "Post-training",
  cover: "post-16-jungfrau.jpg",
  photos: [
    { file: "post-01-portrait-1.jpg", caption: "Portrait", focus: "50% 14%" },
    { file: "post-02-portrait-2.jpg", caption: "Portrait", focus: "50% 12%" },
    {
      file: "post-03-emanuel-medical-center.jpg",
      caption: "With colleagues at Emanuel Medical Center",
    },
    {
      file: "post-04-turlock.jpg",
      caption: "California State University, Stanislaus, Turlock",
      focus: "50% 75%",
    },
    { file: "post-05-fresno-california.jpg", caption: "Fresno, California" },
    {
      file: "post-06-dr-gloria-zhang.jpg",
      caption: "With Dr. Gloria Zhang at the SCAPE 9th Annual Conference, 2023",
      focus: "50% 24%",
    },
    {
      file: "post-07-dr-zhong-wang.jpg",
      caption: "With Dr. Zhong Wang at the SCAPE conference",
    },
    {
      file: "post-08-scape-friends.jpg",
      caption: "With friends at the SCAPE conference",
    },
    {
      file: "post-09-smu-alumni.jpg",
      caption:
        "With Shandong Medical University alumni at the SCAPE conference",
    },
    {
      file: "post-10-dr-hongzhi-zou-dr-guodong-li.jpg",
      caption: "With Dr. Hongzhi Zou and Dr. Guodong Li",
    },
    {
      file: "post-11-dr-li-huang.jpg",
      caption:
        "With Dr. Li Huang at a Shanghai Jiao Tong University School of Medicine alumni event",
      focus: "50% 57%",
    },
    { file: "post-12-lake-tahoe.jpg", caption: "Lake Tahoe" },
    {
      file: "post-13-big-sur.jpg",
      caption: "Big Sur, California",
      focus: "10% 50%",
    },
    {
      file: "post-14-neuschwanstein-castle.jpg",
      caption: "Neuschwanstein Castle, Germany",
      focus: "30% 50%",
    },
    { file: "post-15-lucerne.jpg", caption: "Lucerne, Switzerland" },
    { file: "post-16-jungfrau.jpg", caption: "Jungfrau, Switzerland" },
  ],
};

/** The order used on the Photo Galleries page. */
export const GALLERIES: Gallery[] = [
  hometown,
  shandong,
  sjtu,
  sph,
  ucsd,
  uci,
  ucla,
  postTraining,
];
