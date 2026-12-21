<?php

function maiteam_img($file) {
    $uploads = wp_upload_dir();
    return $uploads['baseurl'] . '/2026/11/' . $file;
}

function maiteam_theme_img($file) {
    return get_template_directory_uri() . '/assets/img/' . $file;
}

function maiteam_hover_head() {
    return maiteam_theme_img('hover-head.svg');
}

function maiteam_get_members() {
    return array(
        'mark-lorence' => array(
            'name'      => 'Mark Lorence Loncion',
            'role'      => 'Programmer',
            'age'       => '22',
            'birthdate' => 'March 5, 2004',
            'address'   => 'Gusa, Bonbon, Opol',
            'school'    => array(
                'elementary'  => array(
                    'name' => 'Opol Central School',
                    'logo' => maiteam_theme_img('loncion/elementary.png'),
                ),
                'high_school' => array(
                    'name' => 'Opol National Secondary Technical School',
                    'logo' => maiteam_theme_img('loncion/high_school.png'),
                ),
                'college'     => array(
                    'name' => 'Opol Community College',
                    'logo' => maiteam_theme_img('loncion/college.png'),
                ),
            ),
            'phone'     => '09386926535',
            'email'     => 'marklorenceloncion9@gmail.com',
            'portrait'  => maiteam_img('Professional-ID-Portrait-on-White-Background.png'),
            'hover'     => maiteam_theme_img('loncion-spiderman.png'),
            'about'     => array(
                'Hi! I\'m Mark Lorence Loncion, an aspiring programmer from Gusa, Bonbon, Opol. I studied at Opol Community College, where I continued developing my knowledge and interest in technology and programming. I have experience working with HTML, CSS, JavaScript, PHP, Python, IoT, and web and mobile development. I enjoy exploring different technologies and learning how to turn simple ideas into useful and working applications.',
                'My interest in programming comes from my curiosity about how websites, applications, and systems work behind the scenes. I enjoy creating things, experimenting with new ideas, and finding ways to solve problems through technology. Although programming can sometimes be challenging, I see every challenge as an opportunity to learn something new and improve my skills.',
                'My goal is to become a skilled software engineer and build applications that are not only functional but also simple, reliable, and enjoyable to use. I am also interested in growing my knowledge in web and game development because I want to explore more ways to create interactive and meaningful digital experiences.',
                'As a programmer, I believe that learning never really stops. I try to improve myself through hands-on projects, research, practice, and learning from my mistakes. I also enjoy working with a team, sharing ideas, listening to suggestions, and helping turn our plans into something real.',
                'Outside of writing code, I enjoy discovering new technologies, exploring creative ideas, and challenging myself to learn things I haven\'t tried before. I know I still have a lot to learn, but I\'m willing to put in the effort, keep improving, and take every opportunity to grow.',
                'I\'m not just learning how to code; I\'m learning how to create, solve problems, and build something meaningful through technology.',
            ),
            'dreams'    => 'To grow into a software engineer who builds clean, honest tools that people actually love to use, and to build a career as a web developer and game developer.',
            'skills'    => array('HTML & CSS', 'JavaScript', 'PHP', 'Python', 'IOT', 'Web Development','Mobile development','Problem Solving','Data Management','Programming'),
            'favorites' => array(
                array('src' => maiteam_theme_img('loncion/loncion-fav-01.jpg'), 'label' => 'Championnn'),
                array('src' => maiteam_theme_img('loncion/loncion-fav-02.jpg'), 'label' => 'Bridge days'),
                array('src' => maiteam_theme_img('loncion/loncion-fav-03.jpg'), 'label' => 'Close frame'),
                array('src' => maiteam_theme_img('loncion/loncion-fav-04.jpg'), 'label' => 'CAPSTONE DEFENDED'),
                array('src' => maiteam_theme_img('loncion/loncion-fav-05.jpg'), 'label' => 'Waterfall calm'),
            ),
            'one_only'  => array(
                'src'     => maiteam_theme_img('loncion/loncion-one-only.png'),
                'caption' => 'The one that stays - red walls, peace signs, and a heart made together.',
            ),
        ),
        'honey-rose' => array(
            'name'      => 'Honey Rose Rivera',
            'role'      => 'Technical Writer',
            'age'       => '22',
            'birthdate' => 'October 17, 2004',
            'address'   => 'Gusa, Bonbon, Opol',
            'school'    => array(
                'elementary'  => array(
                    'name' => 'Igpit Elementary School',
                    'logo' => maiteam_theme_img('rivera/elementary.png'),
                ),
                'high_school' => array(
                    'name' => 'Opol National Secondary Technical School',
                    'logo' => maiteam_theme_img('rivera/high_school.png'),
                ),
                'college'     => array(
                    'name' => 'Opol Community College',
                    'logo' => maiteam_theme_img('rivera/college.png'),
                ),
            ),
            'phone'     => '09262280185',
            'email'     => 'occriverahoneyrose@gmail.com',
            'portrait'  => maiteam_img('Professional-Portrait-on-White-Background.png'),
            'hover'     => maiteam_theme_img('rivera-spidergwen.png'),
            'about'     => array(
                'Hi! I\'m Honey Rose Rivera, an aspiring IT professional from Gusa, Bonbon, Opol. I studied at Opol Community College, where I developed my interest and knowledge in technology. I have skills in technical documentation, hardware troubleshooting, and IoT, which allow me to explore different areas of technology and understand how computer systems and devices work.',
                'I enjoy learning new things, discovering how technology works, and finding solutions to different challenges. I\'m naturally curious and always interested in trying something new, especially when it gives me an opportunity to improve my knowledge and develop my skills. I believe that every experience, whether successful or challenging, teaches me something valuable.',
                'As a member of the team, I help organize project information, document our progress, and understand the technical aspects of our work. I also enjoy collaborating with my teammates, sharing ideas, helping when needed, and learning from everyone\'s experiences. I believe that good teamwork, patience, and communication are important in completing a successful project.',
                'My goal is to continue growing in the field of information technology and become a skilled professional who can contribute to meaningful projects. I want to explore more about hardware, software, and emerging technologies while gaining experience that will help me become more confident and capable.',
                'I know there is still a lot for me to learn, but I\'m willing to take on challenges, improve through experience, and make the most of every opportunity. For me, progress comes from being curious, staying motivated, and never being afraid to learn something new.',
            ),
            'dreams'    => 'To build a career as a technical writer who makes complex ideas feel simple through clear manuals, stories, and messages that help people understand and move forward.',
            'skills'    => array('Technical Writing', 'Documentation', 'Hardware Troubleshooting', 'IOT','Problem Solving','Data gathering'),
            'favorites' => array(
                array('src' => maiteam_theme_img('rivera/rivera-fav-01.jpg'), 'label' => 'Waterfall view'),
                array('src' => maiteam_theme_img('rivera/rivera-fav-02.jpg'), 'label' => 'Love in the sand'),
                array('src' => maiteam_theme_img('rivera/rivera-fav-03.jpg'), 'label' => 'Friends by the falls'),
                array('src' => maiteam_theme_img('rivera/rivera-fav-04.jpg'), 'label' => 'Sunset shore'),
                array('src' => maiteam_theme_img('rivera/rivera-fav-05.jpg'), 'label' => 'Golden hour'),
            ),
            'one_only'  => array(
                'src'     => maiteam_theme_img('rivera/rivera-one-only.png'),
                'caption' => 'The one that stays - a quiet smile beside someone who feels like home.',
            ),
        ),
        'qeeundilyn' => array(
            'name'      => 'Qeeundilyn Castil',
            'role'      => 'System Analyst',
            'age'       => '27',
            'birthdate' => 'June 1, 1999',
            'address'   => 'Luyong Bonbon, Opol',
            'school'    => array(
                'elementary'  => array(
                    'name' => 'Manduao Elementary School',
                    'logo' => maiteam_theme_img('castil/elementary.png'),
                ),
                'high_school' => array(
                    'name' => 'Camiguin National High School',
                    'logo' => maiteam_theme_img('castil/high_school.png'),
                ),
                'college'     => array(
                    'name' => 'Opol Community College',
                    'logo' => maiteam_theme_img('loncion/college.png'),
                ),
            ),
            'phone'     => '09226735510',
            'email'     => 'castil.queendilyn@gmail.com',
            'portrait'  => maiteam_img('Professional-Business-Headshot.png'),
            'hover'     => maiteam_theme_img('castil-starfire.png'),
            'about'     => array(
                'Hi! I\'m Qeeundilyn Castil, an aspiring IT professional from Luyong Bonbon, Opol. I studied at Opol Community College, where I gained knowledge and experience in technology and system development. My skills include systems analysis, requirements gathering, and problem-solving. These skills help me understand different situations, identify what needs to be improved, and find possible solutions to everyday challenges.',
                'I enjoy learning new things, exploring ideas, and discovering ways to improve myself. I believe that every experience has something to teach, especially when facing challenges that require patience, creativity, and determination. I\'m someone who values personal growth and believes that small improvements can lead to bigger achievements in the future.',
                'As the team\'s system analyst, I help understand the needs and goals of our project. I gather important information, organize requirements, and work with my teammates to make sure we have a clear direction before developing a system. I also enjoy exchanging ideas, listening to different opinions, and helping the team stay focused on what we want to achieve.',
                'One of my biggest dreams is to become a successful business owner someday. I want to build something of my own, become financially independent, and create opportunities not only for myself but also for others. At the same time, I believe that maintaining a healthy and balanced life is important in achieving long-term success.',
                'I know that reaching my goals will take time, effort, and continuous learning. I\'m willing to face new challenges, gain more experience, and make the most of every opportunity that comes my way. I believe that with determination, hard work, and the right mindset, I can turn my dreams into reality.',
            ),
            'dreams'    => 'To become a successful business owner and to stay healthy enough to keep building my career for the long run.',
            'skills'    => array('Systems Analysis','Database Management','IOT','Computer hardware', 'Requirements Gathering', 'Problem Solving'),
            'favorites' => array(
                array('src' => maiteam_theme_img('castil/castil-fav-01.jpg'), 'label' => 'Peace sign'),
                array('src' => maiteam_theme_img('castil/castil-fav-02.jpg'), 'label' => 'Snack stop'),
                array('src' => maiteam_theme_img('castil/castil-fav-03.jpg'), 'label' => 'Side by side'),
                array('src' => maiteam_theme_img('castil/castil-fav-04.jpg'), 'label' => 'Red lanterns'),
                array('src' => maiteam_theme_img('castil/castil-fav-05.jpg'), 'label' => 'Family day'),
            ),
            'one_only'  => array(
                'src'     => maiteam_theme_img('castil/castil-one-only.jpg'),
                'caption' => 'The one that stays - a shared smile under the orange roof.',
            ),
        ),
        'michelou' => array(
            'name'      => 'Michelou Maglangit',
            'role'      => 'Project Manager',
            'age'       => '22',
            'birthdate' => 'September 21, 2004',
            'address'   => 'Zone 4, Malanang, Opol, Mis. Or.',
            'school'    => array(
                'elementary'  => array(
                    'name' => 'Malanang Elementary School',
                    'logo' => maiteam_theme_img('maglangit/elementary.png'),
                ),
                'high_school' => array(
                    'name' => 'Opol National Secondary Technical School',
                    'logo' => maiteam_theme_img('loncion/high_school.png'),
                ),
                'college'     => array(
                    'name' => 'Opol Community College',
                    'logo' => maiteam_theme_img('loncion/college.png'),
                ),
            ),
            'phone'     => '09941469123',
            'email'     => 'mitchirlou6@gmail.com',
            'portrait'  => maiteam_img('Professional-CV-Portrait.png'),
            'hover'     => maiteam_theme_img('maglangit/maglangit-wonderwoman.png'),
            'about'     => array(
                'Hi! I\'m Michelou Maglangit, an aspiring professional from Malanang, Opol. I studied at Opol Community College, where I gained valuable knowledge and experiences that helped me develop my skills and confidence. My strengths include project management, planning and scheduling, team coordination, and leadership. I enjoy taking responsibility, organizing tasks, and helping people work together toward a common goal.',
                'I consider myself someone who values discipline, teamwork, and responsibility. I enjoy learning from different experiences, facing challenges, and finding ways to improve myself. I believe that being a good leader is not just about giving instructions but also about listening, understanding others, and setting a good example.',
                'As the team\'s project manager, I help organize our activities, monitor our progress, and make sure everyone understands their responsibilities. I value everyone\'s ideas and opinions because I believe that a successful project is built through cooperation and trust. I also try to keep the team motivated, especially when we encounter difficulties along the way.',
                'One of my biggest dreams is to build a career in the military. I admire the discipline, courage, dedication, and sense of responsibility that come with serving others. I want to develop these qualities further and become someone who can be trusted, make responsible decisions, and contribute positively to the community.',
                'I understand that achieving my goals will require patience, hard work, and determination. I\'m willing to learn, accept challenges, and continue improving myself. For me, every experience is another step toward becoming the person I want to be and building the future I have always dreamed of.',
            ),
            'dreams'    => 'To build a career in the military and serve with discipline and responsibility.',
            'skills'    => array('Project Management', 'Planning & Scheduling', 'Team Coordination', 'Leadership','Time management', 'Documentation','Database Management'),
            'favorites' => array(
                array('src' => maiteam_theme_img('maglangit/maglangit-fav-01-mall.jpg'), 'label' => 'Mall light'),
                array('src' => maiteam_theme_img('maglangit/maglangit-fav-02-florals.jpg'), 'label' => 'Soft florals'),
                array('src' => maiteam_theme_img('maglangit/maglangit-fav-03-family.jpg'), 'label' => 'Family days'),
                array('src' => maiteam_theme_img('maglangit/maglangit-fav-04-blue-m.jpg'), 'label' => 'Blue M days'),
                array('src' => maiteam_theme_img('maglangit/maglangit-fav-05-divine-mercy.jpg'), 'label' => 'Sacred steps'),
            ),
            'one_only'  => array(
                'src'     => maiteam_theme_img('maglangit/maglangit-one-only.jpg'),
                'caption' => 'The one moment that stays - caps, blooms, and a proud smile on graduation day.',
            ),
        ),
    );
}

function maiteam_get_member($slug) {
    $members = maiteam_get_members();
    return isset($members[$slug]) ? $members[$slug] : null;
}
