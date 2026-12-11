// 40th BSM Annual International Conference 2026 — schedule data.
// Transcribed from "Program Schedule 40 th BSM Annual International Conference.pdf" (Dec 10, 2026 version).
// Times are 24h, Asia/Dhaka. Rooms are kept exactly as listed in the PDF (clashes not resolved yet).
// Corrected obvious AM/PM typos: Tech Session 4 end "11:15 PM" -> 11:15; Tech Session 5 "12:01/12:02 AM" -> PM.
//
// Item format: [start, end, code, title, speaker]

window.CONF = {
  name: "40th BSM Annual International Conference 2026",
  subtitle: "and Golden Jubilee Celebration · Bangladesh Society of Microbiologists",
  updated: "2026-12-10",
  days: {
    1: { date: "2026-12-19", label: "Day 1 · Sat, Dec 19", venue: "Pan Pacific Sonargaon, Dhaka" },
    2: { date: "2026-12-20", label: "Day 2 · Sun, Dec 20", venue: "CCULB Resort & Convention Hall, Purbachal" }
  },
  themes: {
    AMS: "Antimicrobial Resistance and Stewardship",
    IVP: "Infectious Diseases, Vaccines and Infection Prevention",
    MES: "Microbes for Environmental Sustainability",
    MFA: "Microbes in Food and Agriculture",
    PIB: "Pharmaceutical and Industrial Biotechnology",
    MGS: "Microbial Genomics, Metagenomics and Systems Biology",
    OHM: "One Health and Microbiome",
    CBL: "Cancer Biology"
  },
  sessions: [
    // ───────────────────────── DAY 1 ─────────────────────────
    { day: 1, start: "08:30", end: "09:30", kind: "Flash talks", title: "Flash Talk: Session 1", hall: "Hall Padma", items: [
      ["08:31","08:35","AMS-F01","Characterization of Antimicrobial-resistant Clinical Klebsiella pneumoniae: Epidemiology, Biofilm Formation and OqxAB Efflux Pump Expression in Chattogram, Bangladesh","Rinvi Nusrat Prapti; University of Chittagong"],
      ["08:36","08:40","AMS-F02","Antimicrobial Resistance, Virulence and Quorum-Sensing Profiling Of Clinical Pseudomonas aeruginosa Isolates from Multispecialty Hospitals in Southern Bangladesh","Fariha Ahmed Raisa; University of Chittagong"],
      ["08:41","08:45","AMS-F03","Breaking Biofilms, Beating Resistance: In Silico Identification and Molecular Docking Analysis of AI-Designed Antimicrobial Peptides Targeting MRSA","Shafayate Rabbana Mormita; Bangladesh University of Health Sciences (BUHS)"],
      ["08:46","08:50","AMS-F04","From Commensal to Emerging Superbug: A Study on Phenotypic and Genomic Traits of Multidrug-Resistant Morganella morganii","Sahadat Hossan; Dept. of Microbiology, University of Dhaka"],
      ["08:51","08:55","AMS-F05","Hospital Wastewater Drives the Environmental Dissemination of Carbapenem-Resistant and Hypervirulent Klebsiella pneumoniae and Pseudomonas aeruginosa: Implications for Environmental and Public Health","Hemayet Hossain; Dept. of Microbiology, Gono Bishwabidyalay"],
      ["08:56","09:00","AMS-F06","In Vitro and In Vivo Antibacterial Efficacy of Violacein Against Methicillin-resistant Staphylococcus aureus","Nabila Khanam; Dept. of Microbiology, University of Dhaka"],
      ["09:01","09:05","AMS-F07","Microbial Bioburden and Antimicrobial Susceptibility of High-Touch Surfaces and Patient-Care Materials in an Ophthalmic Hospital","Sadiya Sultana; Stamford University Bangladesh"],
      ["09:06","09:10","AMS-F08","An In Vitro Framework for The Development of Phage and Phage Cocktail Targeting Antibiotic-Resistant Bacteria Isolated from Wastewater","Kishan Nandi Shoudho; Bangladesh University of Engineering and Technology"],
      ["09:11","09:15","AMS-F09","Microbial Community Diversity Across a Hospital–Household–River Wastewater Continuum: Metagenomic Evidence of a Persistent Enteric Signature from Untreated Hospital Effluent","Musfikur Alam Muhit; Dept. of Microbiology, Jashore University of Science and Technology"],
      ["09:16","09:20","AMS-F10","Emergence of Multidrug-Resistant and ESBL-Producing Shigella flexneri and Shigella dysenteriae in the Goat Meat Production Environment: Evidence from a One Health Study in Bangladesh","Md. Shihab Uddin Foysol; Dept. of Medicine, Sylhet Agricultural University"],
      ["09:21","09:25","AMS-F11","Isolation, Characterization, and Alginate Hydrogel Delivery of a Klebsiella aerogenes Bacteriophage and Its Impact on Biofilm Degradation","Istiaque Zaeem; Dept. of Genetic Engineering and Biotechnology, Shahjalal University of Science and Technology"]
    ]},
    { day: 1, start: "08:30", end: "09:30", kind: "Flash talks", title: "Flash Talk: Session 2", hall: "Hall Surma", items: [
      ["08:31","08:35","CBL-F01","A Novel Lectin from the Freshwater Mussel Lamellidens Marginalis Demonstrated Antibacterial, Antibiofilm, Antifungal and Potent In Vivo Antitumor Activity","Sumaia Marjan Mim; Dept. of Biochemistry and Molecular Biology, University of Rajshahi"],
      ["08:36","08:40","IVP-F01","A Comparative Genomic Analysis of Bacteria Isolated from the International Space Station: A Cross-Phylum, Multi-Level Study","Alvee Alam; Dept. of Genetic Engineering and Biotechnology, Shahjalal University of Science and Technology"],
      ["08:41","08:45","IVP-F02","Combating Burn-Wound Infections: Zinc Sulfate as a Multi-Target Adjuvant Against Methicillin-resistant Staphylococcus aureus","Anik Saha; Dept. of Microbiology, University of Dhaka"],
      ["08:46","08:50","IVP-F03","Bacillary Burden and Bacillus Population Phenotype: A Detector-Validated Quantitative Analysis of Ziehl–Neelsen Sputum Microscopy","Mahin Bin Marfath; Dept. of CSE, Bangladesh University of Business and Technology (BUBT)"],
      ["08:51","08:55","IVP-F04","Biofilm Phenotyping of Wound-Derived Pseudomonas aeruginosa and Staphylococcus aureus and Comparative Evaluation of Anti-Biofilm Activity of Neem, Tulsi, and Boroi Extracts Against These Isolates","Israt Jahan; Dept. of Microbiology, Stamford University Bangladesh"],
      ["08:56","09:00","MFA-F01","Biosynthesis of Zinc Oxide Nanoparticles by Priestia aryabhattai and Their Activity Against Plant-Associated Fungi","Most. Tasmim Tabassum; Dept. of Microbiology, University of Dhaka"],
      ["09:01","09:05","MFA-F02","Genomic Insights into a Carbapenem-Resistant Fish Pathogen: Whole-Genome Sequencing of Aeromonas veronii from Diseased Nile Tilapia in Bangladesh","Mt. Marufa Khatun; Dept. of Aquatic Animal Health Management, Sher-e-Bangla Agricultural University"],
      ["09:06","09:10","MFA-F03","Antimicrobial Resistance and Biofilm Formation in Escherichia coli and Klebsiella pneumoniae isolated from Eggshells and Edible Egg Contents","Nubah Nashita Farihat; Interdisciplinary Institute for Food Security, Bangladesh Agricultural University"],
      ["09:11","09:15","MFA-F04","Harnessing dietary humic substances to modulate gut microbiomes, intestinal morphology, and physiological responses in juvenile Nile tilapia (Oreochromis niloticus)","Kazi Sumaiya; Chattogram Veterinary and Animal Sciences University"],
      ["09:16","09:20","MFA-F05","Stress Tolerance, Antimicrobial Resistance, and Virulence Gene Diversity Underlying Species-Specific Persistence and Pathogenic Potential in Listeria spp.","Mahmuda Akter Sania; Dept. of Microbiology, University of Dhaka"],
      ["09:21","09:25","MFA-F06","Burkholderia contaminans NZ induces functional restructuring of rice rhizosphere microbiome","Fahmida Anika Khan; Dept. of Biochemistry and Molecular Biology, University of Dhaka"],
      ["09:26","09:30","MFA-F07","Probiotic Bacillus subtilis Enhances the Growth of Microalgae Chlorella vulgaris during Co-cultivation for Potential Aquafeed Development","Abu Hena Mostofa Kamal; Dept. of Chemical and Energy Engineering, Curtin University Malaysia"]
    ]},
    { day: 1, start: "08:30", end: "09:30", kind: "Flash talks", title: "Flash Talk: Session 3", hall: "Main Auditorium", items: [
      ["08:31","08:35","MGS-F01","Xpert MTB/RIF Ultra Cycle Threshold Values Can Predict Specific Amino Acid Changes in rpoB Gene for Rifampicin Resistance in Tuberculosis","Rumana Nasrin; Infectious Diseases Division, icddr,b"],
      ["08:36","08:40","MGS-F02","Phenotypic, Molecular and Genomic Characterization of Multidrug Resistant Escherichia coli Associated with Surgical Site Infections in Southern Bangladesh","A.K.M. Akbar Kabir; Dept. of Microbiology, University of Dhaka; Sher-E-Bangla Medical College"],
      ["08:41","08:45","MGS-F03","Exploring the Association Between Vaginal Microbiome Alterations and Female Infertility Using 16S Amplicon Metagenomic Analysis","Musfeka Ikfat Mitu; Dept. of Microbiology, University of Dhaka"],
      ["08:46","08:50","PIB-F01","Multi-Antigenic Lateral Flow Based Diagnostic Platform for Detection of Foot-and-Mouth Disease Virus in Bovine Sera Samples","Noor-E-Meem; Dept. of Microbiology, University of Dhaka"],
      ["08:51","08:55","PIB-F02","Unraveling the Antibacterial Potential of Garlic (Allium sativum) Bioactive Phytochemicals Against Listeria monocytogenes: Computational Insights, In Vitro and In Vivo Evidence","Arnob Saha; Bangladesh Agricultural University"],
      ["08:56","09:00","PIB-F03","Could Prophage Induction a Novel Therapeutic Approach for Inhibition of Pathogenic Acinetobacter baumannii?","S. M. Mahinul Islam; ComBAT Laboratory, Dept. of Microbiology, BRAC University"],
      ["09:01","09:05","PIB-F04","Evaluate the Quality of Baby Chick Ranikhet Disease Vaccine Based on Viral Titer, Sterility, and Molecular Detection","Mahmuda Tasnim Fabiha; Dept. of Microbiology, Stamford University Bangladesh"],
      ["09:06","09:10","PIB-F05","Evaluation of Bioactive Pigments produced by Marine Mammaliicoccus spp from the Bay of Bengal, Bangladesh","Masuma Tabassum Moumi; Dept. of Microbiology, University of Dhaka"],
      ["09:11","09:15","PIB-F06","Exploring Cultivable Marine Bacterial Resources for Biotechnological Potential: From Functional Diversity and Genomic Blueprint to Application Prospects","Bushra Ahmed; Dept. of Microbiology, University of Dhaka"],
      ["09:16","09:20","PIB-F07","Harnessing Landfill-Derived Bacteria for Sustainable PHB Bioplastic Production: A Fermentation-Based Approach","Khadeja Akter Riya; Dept. of Environmental Science and Disaster Management, Noakhali Science & Technology University"],
      ["09:21","09:25","PIB-F08","Machine Learning Approach Identifies Effective Antibiotic Combinations Against Extensively Drug-Resistant (XDR) Acinetobacter baumannii","Tanvir Ahamed Sayam; ComBAT Laboratory, Dept. of Microbiology, BRAC University"]
    ]},
    { day: 1, start: "08:30", end: "09:30", kind: "Flash talks", title: "Flash Talk: Session 4", hall: "Main Auditorium", items: [
      ["08:31","08:35","MES-F01","Isolation and Characterization of Dye-Degrading Bacteria from Savar EPZ Textile Effluents","Abir Talukder; Dept. of Microbiology, University of Dhaka"],
      ["08:36","08:40","MES-F02","Cyanogenic Bioleaching of Copper and Nickel from Electronic and Electrical Waste Using Indigenous Bacterial Strains","Arijit Chakraborty; Dept. of Microbiology, University of Chittagong"],
      ["08:41","08:45","MES-F03","Extracellular Enzymes from Bacillus cereus: A Sustainable Approach to Environment Friendly Laundry Detergents","Tasnim Rahman; Dept. of Microbiology, North South University (NSU)"],
      ["08:46","08:50","MES-F04","Genomic and Biochemical Characterization of Lipase from Acinetobacter nosocomialis Isolated from Oil-Contaminated Soil and Evaluation of Its Deinking Potential","Jarin Tasnim Oishy; Dept. of Microbiology, University of Chittagong"],
      ["08:51","08:55","OHM-F01","Molecular Characterization of Multidrug-Resistant, Virulent, and Biofilm-Forming Enterococcus faecalis and Enterococcus faecium Across the Goat Meat Production Environment in Bangladesh","Farhaj Ahammed Arnob; Dept. of Medicine, Sylhet Agricultural University"],
      ["08:56","09:00","OHM-F02","Humanization of the Murine Gut Microbiota via Fecal Transplantation: A Metagenomic Analysis of Engraftment and Ecological Restructuring","Md. Al Hadi Islam; Dept. of Microbiology, Jashore University of Science and Technology"],
      ["09:01","09:05","OHM-F03","Molecular Epidemiology and Zoonotic Potential of Cryptosporidium and Giardia in Cats and Dogs in Bangladesh","Maksuda Akter Mily; Dept. of Medicine, Gazipur Agricultural University"],
      ["09:06","09:10","OHM-F04","Gut Microbiome Dysbiosis and Functional Signatures Associated with Diarrhea in Dairy Calves","Md Abu Ahsan Gilman; Molecular Biology and Bioinformatics Laboratory, Gazipur Agricultural University"],
      ["09:11","09:15","OHM-F05","Diet-Associated Differences in the Rumen Microbiome and Resistome of Bangladeshi Cattle","Hafsa Akter; Dept. of Microbiology, University of Dhaka"],
      ["09:16","09:20","OHM-F06","Serological and Molecular Investigation of Toxoplasma gondii in Domestic Cats in Dhaka City, Bangladesh","Jannatul Bakia Tamanna; Dept. of Medicine, Gazipur Agricultural University"],
      ["09:21","09:25","OHM-F07","Antibiotic-Protected Intracellular Persistence and Cell-to-Cell Transmission Potential of Bacillus tropicus Isolated from Chicken Red Blood Cells","Mahi Rubayia Islam; Dept. of Microbiology, North South University"]
    ]},
    { day: 1, start: "08:30", end: "11:30", kind: "Poster", title: "Poster Session 1", hall: "Exhibition Area",
      note: "Themes: Antimicrobial Resistance and Stewardship (AMS); Infectious Diseases, Vaccines and Infection Prevention (IVP); Microbes for Environmental Sustainability (MES)" },
    { day: 1, start: "09:30", end: "09:50", kind: "Break", title: "Morning Tea", hall: "Dining Area" },

    { day: 1, start: "10:00", end: "11:15", kind: "Technical session", title: "Technical Session 1", hall: "Main Auditorium",
      theme: "Antimicrobial Resistance and Stewardship (AMS)", items: [
      ["10:01","10:20","Keynote","Antimicrobial Resistance in Bangladesh: Insights from Clinical and Environmental Investigations and Emerging Strategies to Combat Multidrug-Resistant Bacteria","Professor Dr Muhammad Manjurul Karim, Dept. of Microbiology, University of Dhaka"],
      ["10:21","10:30","AMS-O01","Burden, Serotype Distribution, Antimicrobial Resistance, and Clinical Outcomes of Shigella Infection Among Children Aged 6-35 Months in Bangladesh: Findings from the EFGH Study","Farhana Khanam, icddr,b"],
      ["10:31","10:40","AMS-O02","Investigating Structures and Functions of Bacteriophage Depolymerases – Unleashing Nano Warheads Against MDR Pseudomonas aeruginosa","Arrafy Rahman, Dept. of Life Sciences, Independent University, Bangladesh"],
      ["10:41","10:50","AMS-O03","Impact of Biosecurity-Based Antibiotic Stewardship on Antimicrobial Resistance in Broiler Production: A One Health Field Epidemiological Study in Bangladesh","Sajjad Hossain, Sher-e-Bangla Agricultural University"],
      ["10:51","11:00","AMS-O04","Phage Against Resistance: A Sustainable Approach to Multidrug-Resistant Enterobacter hormaechei","Afrin Jahan Mumu, Dept. of Microbiology, University of Dhaka"],
      ["11:01","11:10","AMS-O05","Unraveling the Self-Immunity Mechanism of the Novel Lantibiotic Homicorcin through Computational and Experimental Studies","Md. Amzad Hossain, Dept. of Biochemistry and Molecular Biology, University of Dhaka; Dept. of GEB, Jagannath University"]
    ]},
    { day: 1, start: "10:00", end: "11:15", kind: "Technical session", title: "Technical Session 2", hall: "Main Auditorium",
      theme: "Cancer Biology (CBL) and Infectious Diseases, Vaccines and Infection Prevention (IVP)", items: [
      ["10:01","10:20","Keynote","Cancer Biology and Infectious Diseases, Vaccines and Infection Prevention","Professor Dr Nihad Adnan, Dept. of Microbiology, Jahangirnagar University"],
      ["10:21","10:30","IVP-O01","Rising Burden and Antimicrobial Resistance of Aeromonas in Diarrhea: A Decade of Hospital-Based Surveillance","Kamrun Nahar, icddr,b"],
      ["10:31","10:40","IVP-O02","Effector memory Th-cells and antibody mediated immune responses against novel antigens in enterotoxigenic Escherichia coli (ETEC) infected diarrheal patients","Marjahan Akhtar, icddr,b"],
      ["10:41","10:50","IVP-O03","Genomic Insights into Drug Resistance and Transmission Dynamics of Multidrug-Resistant Tuberculosis Strains in Bangladesh","Mohammad Khaja Mafij Uddin, icddr,b"],
      ["10:51","11:00","CBL-O01","Comparative Genotype and Allele Frequency Analysis of CYP1A1 Polymorphisms (rs4646903 and rs1048943) in Bangladeshi Shipyard Workers with Occupational Heavy Metal Exposure","Neelanjana Rahman, Dept. of Microbiology, BRAC University"],
      ["11:01","11:10","CBL-O02","A Novel Multiple Sugar-Binding Lectin from Bellamya bengalensis: Purification, Characterization, Immunomodulatory Activity, and Therapeutic Efficacy","Md. Asif, Dept. of Microbiology, University of Rajshahi"]
    ]},
    { day: 1, start: "10:00", end: "11:15", kind: "Technical session", title: "Technical Session 3", hall: "Hall Padma",
      theme: "Microbes for Environmental Sustainability (MES) and One Health and Microbiome (OHM)", items: [
      ["10:01","10:20","Keynote","Evolutionary trajectory and genomic diversity of Vibrio cholerae associated with the 7th cholera pandemic: a water-borne and climate-driven seasonal disease","Munirul Alam PhD, FBAS, FAAM, Emeritus Scientist, Infectious Diseases Division, icddr,b"],
      ["10:21","10:30","MES-O01","AMR among Vibrio species in shrimp hatchery environments – a public health concern","Mohammad Shamsur Rahman, Dept. of Fisheries, University of Dhaka"],
      ["10:31","10:40","MES-O02","Combined Application of Saccharomyces cerevisiae and Bacillus megaterium can Reduce the Use of Urea and Zinc Fertilizers on Okra (Abelmoschus esculentus)","Israt Jahan Rini, Apex Biofertilizers and Biopesticides Limited"],
      ["10:41","10:50","OHM-O01","Widespread adulticide resistance and preserved larval susceptibility to temephos in Aedes mosquitoes across four major city corporations in Bangladesh","Md. Arko Ayon Chowdhury, Independent University, Bangladesh; icddr,b"],
      ["10:51","11:00","OHM-O02","High Frequency of Knockdown-resistance mutations identified in Phlebotomus argentipes in Two Kala-azar Endemic Subdistricts of Bangladesh","Md. Siam Hossain, Dept. of Biochemistry and Molecular Biology, University of Dhaka; icddr,b"],
      ["11:01","11:10","OHM-O03","Molecular Investigation of Meat-Borne Zoonotic Protozoa in Food Animals and Poultry in Bangladesh","Sourov Sutradhar, Dept. of Medicine, Gazipur Agricultural University"]
    ]},
    { day: 1, start: "10:00", end: "11:15", kind: "Technical session", title: "Technical Session 4", hall: "Hall Surma",
      theme: "Microbes in Food and Agriculture (MFA)", items: [
      ["10:01","10:20","Keynote","Potential role of Bacteriocins for clean aquatic systems","Gargi Dey, School of Biotechnology, Kalinga Institute of Industrial Technology University, India"],
      ["10:21","10:30","MFA-O01","First Report of the Emergence of Duck Hepatitis Virus 1 Associated with Duck Viral Hepatitis in Young Ducklings in Bangladesh","Dr. Sukumar Saha, Dept. of Microbiology and Hygiene, Bangladesh Agricultural University"],
      ["10:31","10:40","MFA-O02","Arbuscular mycorrhizal fungi (AMF) association links zinc accumulation with reduced bacterial leaf blight severity in Zn-biofortified rice","Dr. Mohammad Robel Hossen Patwary, BCSIR, Dhaka"],
      ["10:41","10:50","MFA-O03","Harnessing Azadirachta indica-associated Endophytic Fungi for Sustainable Agriculture: Plant Growth Promotion and Multi-stress Tolerance","S. M. Yousuf Uddin, Shahjalal University of Science and Technology"],
      ["10:51","11:00","MFA-O04","Exploring the Potential of Lipopeptide Biosurfactants from Indigenous Bacillus subtilis strains in Plant Disease Management for Sustainable Agriculture and Food security","Tanjil Arif, Dept. of Microbiology, University of Dhaka"],
      ["11:01","11:10","MFA-O05","Biogenic Ag/AgCl Nanocomposites from Neem Endophytes: A Multifunctional Nanoplatform for MDR Pathogen Control and Rice Growth Promotion","Toufiq Been Faisal Nafi, Dept. of GEB, Shahjalal University of Science and Technology"]
    ]},

    { day: 1, start: "11:20", end: "12:35", kind: "Technical session", title: "Technical Session 5", hall: "Main Auditorium",
      theme: "Pharmaceutical and Industrial Biotechnology (PIB)", items: [
      ["11:20","11:40","Keynote 1","Rapid Quantification of Dynamic Microbial Physiology via NADH: Quinone Reductase","Professor Dr Shiro Yamashoji, Shizuoka Institute of Science and Technology, Japan"],
      ["11:41","12:01","Keynote 2","Biogenic Synthesis of MgO Nanoparticles Using Momordica charantia, Nigella sativa, and Fenugreek: A Promising Nanotherapeutic Approach Against STZ-induced Diabetes in Animal Model","Professor Dr Md. Atiar Rahman, Dept. of Biochemistry and Molecular Biology, University of Chittagong"],
      ["12:02","12:12","PIB-O01","Formulation and Antibacterial Evaluation of a Functional Herbal Candy Against Pneumonia-Causing Bacteria","Abdul Matin, Dept. of Food Processing and Engineering"],
      ["12:13","12:23","PIB-O02","Strain Improvement of Priestia qingshengii EWUKR-12 for Enhanced L-Glutaminase Production through Random Mutagenesis","Md. Mohiuddin Kabir, Dept. of GEB, East West University"],
      ["12:24","12:34","PIB-O03","Non-Polar Phytochemistry of Sesbania sesban: Integrated Evaluation of Antioxidant, Antimicrobial, Thrombolytic, and Anticancer Activities","Progga Paromita, Dept. of Microbiology, BRAC University"],
      ["12:35","12:45","PIB-O04","Validation of A Portable Electrochemical Phagosensor for Rapid Detection of Typhoid Pathogen Salmonella Typhi DMS_A1","Rafid Muntasir Ul Azam, Dept. of Microbiology, University of Dhaka"]
    ]},
    { day: 1, start: "11:20", end: "12:35", kind: "Technical session", title: "Technical Session 6", hall: "Main Auditorium",
      theme: "Microbial Genomics, Metagenomics and Systems Biology (MGS)", items: [
      ["11:21","11:40","Keynote","A Multi-Component Prebiotic Formulation Selectively Modulates Gut Microbiota in a Humanized Mouse Model","Shaminur Rahman, Assistant Professor, Dept. of Microbiology, Jashore University of Science and Technology"],
      ["11:41","11:50","MGS-O01","Habitat-Associated Variation in Nutritional Composition and Gut Microbiome Diversity of Mugil cephalus in Gher and Adjacent River Habitats of Coastal Bangladesh","Mahmuda Begum, Biological Research Division, BCSIR"],
      ["11:51","12:00","MGS-O02","Genomic Epidemiology and Genetic Relatedness of Antimicrobial-Resistant Morganella morganii in Community and Hospital Settings in Bangladesh","Tahsin Khan, icddr,b"],
      ["12:01","12:10","MGS-O03","Genomic Characterization and Vaccine Coverage of Group B Streptococcus from Stillbirths and Early Neonatal Deaths in Bangladesh","Fardin Farhad, icddr,b"],
      ["12:11","12:20","MGS-O04","Comparative Whole-Genome Analysis of Bangladesh-Linked Measles Virus PZ189094 Reveals H-Protein Epitope-Associated Substitutions within Genotype B3","Hasan Huzayfa Rahaman, Jahangirnagar University"],
      ["12:21","12:30","MGS-O05","Microplastics as Emerging Microbial Niches: Metagenomic Insights into Pathogenicity, Antimicrobial Resistance, and Plastic Degradation in a Tropical River Ecosystem","Md. Riajul Islam, Dept. of Microbiology, University of Dhaka"]
    ]},
    { day: 1, start: "11:20", end: "12:35", kind: "Short oral", title: "Short Oral Presentation: Session 1", hall: "Hall Padma", items: [
      ["11:20","11:25","IVP-PF01","Assessment of Gram-Negative Bacterial Colonization in Pregnant Women Before and After Hospital Stay for Delivery","Md. Sayedur Rahman, icddr,b"],
      ["11:26","11:31","IVP-PF02","Burden of Shigellosis among Household contacts of index cases: a study in the EFGH catchment area, Dhaka, Bangladesh","Md Taufiqul Islam, icddr,b"],
      ["11:32","11:37","IVP-PF03","Hidden reservoirs: Detection of Burkholderia pseudomallei in soils across Bangladesh","Saika Farook, Dept. of Microbiology, Ibrahim Medical College"],
      ["11:38","11:43","IVP-PF04","Higher Population Coverage with Typhoid Conjugate Vaccine is Needed to Induce Herd Protection: Evidence from a Cluster-Randomized Trial in Urban Bangladesh","Faisal Ahmmed, icddr,b"],
      ["11:44","11:49","IVP-PF05","Targeted Next-Generation Sequencing: A Promising Approach for the Diagnosis and Comprehensive Drug Resistance Profiling of Extrapulmonary specimens","Afsana Akter Rupa, icddr,b"],
      ["11:50","11:55","IVP-PF06","Investigation of seroprevalence of Orientia tsutsugamushi among pregnant women within Child health and mortality prevention surveillance, Bangladesh","Arpita Shyama Deb, icddr,b"],
      ["11:56","12:01","IVP-PF07","Persistent Burden of Shigella Infection in Bangladesh: Insights from a Six-Year Hospital-Based Surveillance Study","Asif Haque, icddr,b"],
      ["12:02","12:07","IVP-PF08","Respiratory Virus Epidemiology and Influenza Virus Phylogenetics in Rural Bangladesh, 2021–2022: Findings from an Influenza Vaccine Trial","Warda Haque, icddr,b"],
      ["12:08","12:13","IVP-PF09","Kinetics of IgM and IgG Responses in Survivors of Nipah Virus Infection in Bangladesh","Syed Moinuddin Satter, icddr,b"],
      ["12:14","12:19","IVP-PF10","A Decade Apart, One Genotype: Investigation of Measles-Associated Deaths from CHAMPS Bangladesh","Shammi Akter Trsna, icddr,b"],
      ["12:20","12:25","OHM-PF01","Taxonomic and Functional Gut Microbiome Signatures Associated with Disease Activity and Smoking in Ulcerative Colitis","Tanzim Rahman, icddr,b"],
      ["12:26","12:31","OHM-PF02","An Update on Molecular and Epidemiological Dynamics of Nipah Virus: Evidence from National Nipah Surveillance in Bangladesh, 2024 to 2026","Anika Farzin, icddr,b"]
    ]},
    { day: 1, start: "11:20", end: "12:35", kind: "Short oral", title: "Short Oral Presentation: Session 2", hall: "Hall Surma", items: [
      ["11:20","11:25","MFA-PF01","Suitability Study of Host and Substrates for Producing Arbuscular Mycorrhizal Fungi Inoculum","Mominur Rahman, Bangladesh Agricultural Research Institute (BARI)"],
      ["11:26","11:31","MFA-PF02","Investigating the Natural Co-Infection of Cultured Butter Catfish (Ompok Pabda) With Aeromonas veronii and Dactylogyrus spp. Causing High Mortality in Early Summer","Md. Abdullah Al Mamun"],
      ["11:32","11:37","MGS-PF01","Characterization of Minority Resistance-associated Variants and Phenotypic Susceptibility Profiles in Mixed Mycobacterium tuberculosis Infection","Sunjida Afrin, icddr,b"],
      ["11:38","11:43","MGS-PF02","Integrated Genome-Metabolome Profiling Reveals the Bioactive Metabolite Potential of Sundarbans Soil-Derived Bacteria","Palash Kumar Sarker, National Institute of Biotechnology, Savar"],
      ["11:44","11:49","MGS-PF03","Transcriptomic insights into niche-specific Vibrio cholerae O1 gene expression across stool and vomit environments","Sadia Isfat Ara Rahman, icddr,b"],
      ["11:50","11:55","PIB-PF01","Development and evaluation of an AI model for automated interpretation of Kirby-Bauer disk diffusion results","Zahidul Islam, icddr,b"],
      ["11:56","12:01","PIB-PF02","AI-Powered Low-Cost Infrared Scanner for Reagent-Free Identification of Bacterial Strains","Ahmed Omar, Dept. of Microbiology, BRAC University"],
      ["12:02","12:07","PIB-PF03","From Clinical Specimens to Reliable Infectious Viral Titers: Qualification of a Robust TCID₅₀ Assay for Influenza Virus Quantification","Md Jowel Rana, Virology Laboratory, icddr,b"],
      ["12:08","12:13","AMS-PF01","Genomic Convergence of Hypervirulence and Multidrug Resistance in Nosocomial Klebsiella pneumoniae Isolates Within a Confined Hospital Environment","Professor Dr. Md Thoufic Anam Azad, Faculty of Veterinary & Animal Sciences, University of Rajshahi"],
      ["12:14","12:19","AMS-PF02","Resistome Mapping and Characterization of Microorganisms from Low-Anthropogenic-Impact Highland Aquatic Environments Using Integrated Culture-Based and Multi-Omics Approaches","Shoriful Islam Antar, Jahangirnagar University; Dhaka International University"],
      ["12:20","12:25","AMS-PF03","Bacterial Isolates of Septicaemic Intensive Care Unit Patients And Their Antibiotic Resistance Pattern","Md. Monirul Hoque, Armed Forces Institute of Pathology (AFIP)"],
      ["12:26","12:31","CBL-PF01","Golgi Fingerprints of Cancer: A Golgi-Exclusive Gene Signature Identifies Tumour Type Across 17 Sites Using Machine Learning","Md. Yasin Khan, BRAC University"]
    ]},
    { day: 1, start: "12:30", end: "15:30", kind: "Poster", title: "Poster Session 2", hall: "Exhibition Area",
      note: "Themes: Microbes in Food and Agriculture (MFA); Pharmaceutical and Industrial Biotechnology (PIB); Microbial Genomics, Metagenomics and Systems Biology, One Health and Microbiomes and Cancer Biology (MOC)" },
    { day: 1, start: "12:30", end: "13:45", kind: "Break", title: "Prayer and Lunch Break", hall: "" },
    { day: 1, start: "14:00", end: "15:00", kind: "Plenary", title: "Plenary Session", hall: "Main Auditorium", items: [
      ["14:00","14:30","Plenary 1","The United States Environmental Protection Agency: The Journey of a Bangladeshi American Public Servant","Dr. Jafrul Hasan, Environmental Protection Agency (EPA), USA"],
      ["14:31","15:00","Plenary 2","Potential Mutations as a Barrier to Cross-Species Transmission of Clade 2.3.4.4b Influenza A H5 Viruses in Bangladesh","Mohammed Ziaur Rahman, PhD, Head, One Health Laboratory, Infectious Diseases Division, icddr,b"]
    ]},
    { day: 1, start: "15:30", end: "16:30", kind: "Ceremony", title: "Inaugural Ceremony", hall: "Main Auditorium" },
    { day: 1, start: "16:30", end: "16:45", kind: "Break", title: "Prayer and Afternoon Tea Break", hall: "" },
    { day: 1, start: "16:45", end: "17:15", kind: "Ceremony", title: "Closing Session & Award Giving Ceremony", hall: "Main Auditorium" },
    { day: 1, start: "17:15", end: "18:30", kind: "Business", title: "Business Session (Members only)", hall: "Hall Padma" },

    // ───────────────────────── DAY 2 ─────────────────────────
    { day: 2, start: "08:00", end: "09:00", kind: "Travel", title: "Departure to CCULB Resort, Purbachal", hall: "Mukarram Hussain Khundkar Biggan Bhaban, University of Dhaka" },
    { day: 2, start: "09:00", end: "10:15", kind: "Break", title: "Arrival and Breakfast", hall: "CCULB Resort" },
    { day: 2, start: "10:30", end: "11:30", kind: "Workshop", title: "Career Workshop", hall: "Convention Hall, CCULB Resort", items: [
      ["10:31","11:00","Speaker 1","Beyond Food Safety: The Strategic Role of Microbiologists in Fisheries, Aquaculture & the Food Industry","Syed M Istiak, Business Director, ACI Agrolink Limited"],
      ["11:01","11:30","Speaker 2","Power of Leadership and Team Building Skills for professional success","Galib Mohammad, Chief Marketing Officer (CMO), Building Material Division, Anwar Group of Industries"]
    ]},
    { day: 2, start: "11:30", end: "12:30", kind: "Round table", title: "BSM Golden Jubilee Round Table Discussion", hall: "Convention Hall, CCULB Resort",
      theme: "Strengthening National Workforce in the Health and Education Sectors through the Integration of Microbiologists",
      note: "Moderator: Mahbub Hasan Siddique, PhD, BRAC University",
      people: [
        "Dr Latiful Bari, President, Bangladesh Society of Microbiologists",
        "Professor Dr Sangita Ahmed, General Secretary, Bangladesh Society of Microbiologists",
        "Professor Dr Mojammel Huq, Vice President, Asian Federation of Biotechnologists (AFOB) Bangladesh Region",
        "Professor Dr Shakila Nargis Khan, Chairman, Dept. of Microbiology, University of Dhaka",
        "Prof. Dr. Mohammad Abdullah Yusuf (Sohel), General Secretary, BSMM; Head, Dept. of Microbiology, Dhaka Medical College Hospital",
        "Professor Dr. Muftikhar Ahmed, Chairman, Dept. of Microbiology, American International University–Bangladesh",
        "Dr Khondokar Mahbuba Jamil, Virologist and Public Health Specialist; Former Head, National Polio-ES and Measles-Rubella Laboratory",
        "Mr Shishir Morol, Special Correspondent, The Daily Prothom Alo"
      ] },
    { day: 2, start: "12:30", end: "13:00", kind: "Networking", title: "Networking Session", hall: "CCULB Resort" },
    { day: 2, start: "13:00", end: "14:00", kind: "Break", title: "Lunch and Prayer Break", hall: "CCULB Resort" },
    { day: 2, start: "14:00", end: "16:00", kind: "Cultural", title: "Cultural Programme and Raffle Draw", hall: "CCULB Resort" },
    { day: 2, start: "16:00", end: "16:30", kind: "Break", title: "Afternoon Snacks", hall: "CCULB Resort" },
    { day: 2, start: "16:45", end: "17:30", kind: "Travel", title: "Return to Mukarram Hussain Khundkar Biggan Bhaban, University of Dhaka", hall: "Bus departs CCULB Resort" }
  ]
};
