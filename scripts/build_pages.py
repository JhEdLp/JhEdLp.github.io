"""Generates index.html, projects.html, publications.html and the redirect stubs (about/education/talks/contact).

Edit content HERE, then run `python3 scripts/build_pages.py` from anywhere; hand edits to those HTML files get overwritten.
Project pages under projects/<slug>/ are hand-written and not touched by this script.
"""
import datetime
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo root
EMAIL = 'jeld1207@gmail.com'
SCHOLAR = 'https://scholar.google.com/citations?user=d1QOBbYAAAAJ'
GITHUB = 'https://github.com/JhEdLp'
LINKEDIN = 'https://linkedin.com/in/jhon-lopez-cs'
X = 'https://x.com/Jhon__98__'
CV = 'files/Jhon_Lopez_CV.pdf'
EXT = ' target="_blank" rel="noopener"'
SITE = 'https://jhedlp.github.io/'
TODAY = datetime.date.today()

THEME_JS = ("<script>try{document.documentElement.dataset.theme=localStorage.getItem('theme')||"
            "(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}</script>")


def head(title, desc, path='', image='images/og.png', card='summary_large_image', extra=''):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <meta name="description" content="{desc}">
    <link rel="icon" href="images/favicon.svg" type="image/svg+xml">
    <meta property="og:type" content="website">
    <meta property="og:title" content="{title}">
    <meta property="og:description" content="{desc}">
    <meta property="og:url" content="https://jhedlp.github.io/{path}">
    <meta property="og:image" content="https://jhedlp.github.io/{image}">
    <meta name="twitter:card" content="{card}">
    <link rel="canonical" href="https://jhedlp.github.io/{path}">{extra}
    {THEME_JS}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
'''


NAV = f'''    <nav class="site-nav">
        <div class="wrap">
            <a href="index.html" class="brand">Jhon Lopez</a>
            <ul class="nav-links" id="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="projects.html">Research</a></li>
                <li><a href="publications.html">Publications</a></li>
                <li><a href="{CV}"{EXT}>CV</a></li>
            </ul>
            <button class="icon-btn" id="theme-toggle" aria-label="Toggle theme"></button>
            <button class="icon-btn nav-toggle" id="nav-toggle" aria-label="Menu" aria-expanded="false"><i class="fas fa-bars"></i></button>
        </div>
    </nav>
'''

FOOT = f'''    <footer class="site-footer" id="contact">
        <div class="wrap">
            <div class="footer-links">
                <a href="mailto:{EMAIL}"><i class="fas fa-envelope"></i> {EMAIL}</a>
                <a href="{SCHOLAR}"{EXT}><i class="fas fa-graduation-cap"></i> Scholar</a>
                <a href="{GITHUB}"{EXT}><i class="fab fa-github"></i> GitHub</a>
                <a href="{LINKEDIN}"{EXT}><i class="fab fa-linkedin"></i> LinkedIn</a>
                <a href="{X}"{EXT}><i class="fab fa-x-twitter"></i> X</a>
            </div>
            <p class="footer-meta">&copy; {TODAY.year} Jhon Edinson Lopez Duran · Last updated {TODAY:%B %Y}</p>
        </div>
    </footer>

    <script src="js/main.js"></script>
</body>
</html>
'''


def page(title, desc, main, **og):
    return head(title, desc, **og) + NAV + main + FOOT


def card(media, badges, title, text, links, extra=''):
    b = ''.join(f'<span class="badge {c}">{t}</span>' for t, c in badges)
    l = ''.join(f'<a href="{h}"{EXT if h.startswith("http") else ""}>{t} →</a>' for t, h in links)
    return f'''                <article class="rcard">
                    {media}
                    <div class="rcard-body">
                        <div class="rcard-badges">{b}</div>
                        <h3>{title}</h3>
                        <p>{text}</p>{extra}
                        <div class="rcard-links">{l}</div>
                    </div>
                </article>
'''


def img(src, alt):
    return f'<div class="rcard-media"><img src="{src}" alt="{alt}" loading="lazy"></div>'


NOWA = dict(
    media=img('images/research/nowa.jpg', 'NOWA pipeline: a phase mask in the camera embeds a null-space watermark used to localize tampering'),
    badges=[('CVPR 2026 · Oral', 'gold'), ('Rice University', 'gray')],
    title='NOWA: Null-space Optical Watermark',
    text='A phase mask in the camera aperture hides a watermark in the null space of the optics: invisible in the photo, but it fingerprints the capture and localizes tampering. Validated on a prototype camera.',
    links=[('Paper', 'https://openaccess.thecvf.com/content/CVPR2026/papers/Vargas_NOWA_Null-space_Optical_Watermark_for_Invisible_Capture_Fingerprinting_and_Tamper_CVPR_2026_paper.pdf'), ('arXiv', 'https://arxiv.org/abs/2512.22501')])
PRIV = dict(
    media=img('images/research/priv.jpg', 'Traditional camera versus privacy-preserving camera with an optimized phase mask'),
    badges=[('CVPR 2024', 'violet'), ('First author', 'green')],
    title='Privacy-Preserving Optics for Face De-identification',
    text='Camera optics learned jointly with a network so that identity is removed at capture time, before the image is digitized, while the image stays useful for downstream vision. Core of my PhD.',
    links=[('Project page', 'projects/privacy-optics/'), ('Paper', 'https://openaccess.thecvf.com/content/CVPR2024/html/Lopez_Privacy-Preserving_Optics_for_Enhancing_Protection_in_Face_De-Identification_CVPR_2024_paper.html'), ('arXiv', 'https://arxiv.org/abs/2404.00777')])
SGA = dict(
    media=img('projects/sga/assets/figs/teaser.jpg', 'SGA overview: symbolic geometric verification of LLM-generated animation code'),
    badges=[('EMNLP 2026 Findings', 'violet'), ('First author', 'green')],
    title='SGA: Geometric Verification for Educational Video',
    text='A plug-and-play agent that checks LLM-generated Manim code for spatial overlaps on a symbolic scene graph and fixes them before rendering. Raters preferred it over the raw output in 84% of comparisons.',
    links=[('Project page', 'projects/sga/'), ('Paper', 'https://aclanthology.org/2026.findings-emnlp.454/'), ('arXiv', 'https://arxiv.org/abs/2607.18116')])
DEPTH_SHIELD = dict(
    media=img('images/research/depthshield.jpg', 'DepthShield pipeline: a camera with a phase mask encodes depth, and edits to the capture are detected from inconsistent depth'),
    badges=[('IEEE TPAMI 2026', 'violet'), ('First author', 'green')],
    title='DepthShield: Optical Depth Encoding',
    text='The camera optically encodes scene depth into every photo, so edits that break depth consistency can be detected. Built and calibrated on a phase-mask prototype at Rice University.',
    links=[('Project page', 'projects/depthshield/'), ('Paper', 'https://ieeexplore.ieee.org/document/11777669')])
MAMBA = dict(
    media=img('images/research/mamba.jpg', 'MambaStyle inversion and editing results on faces and cars'),
    badges=[('arXiv 2025', 'gray'), ('First author', 'green')],
    title='MambaStyle: Efficient StyleGAN Inversion',
    text='A single-stage encoder built on vision state-space models for real-image inversion and editing, with fewer parameters and faster inference than state-of-the-art encoders.',
    links=[('arXiv', 'https://arxiv.org/abs/2505.15822')])
DEPTH = dict(
    media=img('images/research/depth.jpg', 'Learned color-coded apertures mounted on camera lenses'),
    badges=[('IEEE TCI 2024', 'violet'), ('ECCV 2024 Workshops', 'violet')],
    title='Coded Apertures for Depth Estimation',
    text='Color and binary coded apertures learned end-to-end with a depth network, recovering depth from a single coded image or a low-cost stereo pair, tested on lab prototypes.',
    links=[('TCI paper', 'https://doi.org/10.1109/TCI.2024.3396700'), ('ECCVW paper', 'https://link.springer.com/chapter/10.1007/978-3-031-91838-4_25')])


def render(item, extra=''):
    return card(item['media'], item['badges'], item['title'], item['text'], item['links'], extra)


home = f'''
    <main>
        <header class="hero">
            <div class="wrap">
                <div class="hero-grid">
                    <div>
                        <h1>Jhon Edinson Lopez Duran</h1>
                        <p class="hero-role">Ph.D. Candidate in Computer Science · Universidad Industrial de Santander · expected graduation April 2027</p>
                        <p class="hero-avail"><span class="dot"></span>Open to work: research-related roles in computer vision and AI, starting 2027</p>
                        <p class="hero-pitch">
                            I work on <strong>computer vision, computational imaging, generative AI and AI safety</strong>.
                            I build vision systems that people can trust: cameras that protect your identity from the moment a photo is taken,
                            images that can prove they are real, and generative models whose results can be checked.
                            My goal is an AI era where we can <strong>trust what we see</strong> and <strong>feel safe when we are seen</strong>.
                        </p>
                        <div class="hero-actions">
                            <a class="btn primary" href="{CV}"{EXT}><i class="fas fa-file-pdf"></i> CV</a>
                            <a class="btn" href="mailto:{EMAIL}"><i class="fas fa-envelope"></i> Email</a>
                            <a class="btn" href="{SCHOLAR}"{EXT}><i class="fas fa-graduation-cap"></i> Scholar</a>
                            <a class="btn" href="{GITHUB}"{EXT}><i class="fab fa-github"></i> GitHub</a>
                            <a class="btn" href="{LINKEDIN}"{EXT}><i class="fab fa-linkedin"></i> LinkedIn</a>
                        </div>
                    </div>
                    <img class="hero-photo" src="images/Photo.jpg" alt="Jhon Edinson Lopez Duran">
                </div>

                <div class="highlights">
                    <div class="highlight"><b>TPAMI 2026</b><span>First author · DepthShield</span></div>
                    <div class="highlight"><b>CVPR 2026</b><span>Oral · NOWA</span></div>
                    <div class="highlight"><b>CVPR 2024</b><span>First author · Privacy Optics</span></div>
                    <div class="highlight"><b>EMNLP 2026</b><span>Findings · first author · SGA</span></div>
                    <div class="highlight"><b>ICIP 2022</b><span>Best Paper Award</span></div>
                    <div class="highlight"><b>80 citations</b><span>h-index 5 · Google Scholar</span></div>
                </div>
            </div>
        </header>

        <section class="section" id="research">
            <div class="wrap">
                <div class="section-head">
                    <div><div class="eyebrow">Selected research</div><h2>What I work on</h2></div>
                    <a class="more" href="projects.html">All research →</a>
                </div>
                <div class="research-grid">
{render(DEPTH_SHIELD)}{render(PRIV)}{render(SGA)}{render(NOWA)}{render(MAMBA)}{render(DEPTH)}                </div>
            </div>
        </section>

        <section class="section" id="news">
            <div class="wrap">
                <div class="section-head"><div><div class="eyebrow">News</div><h2>Recent updates</h2></div></div>
                <ul class="news">
                    <li><time>Nov 2026</time><p><strong>DepthShield</strong> published in <strong>IEEE TPAMI</strong> (first author, with Rice University). <a href="projects/depthshield/">Project page</a></p></li>
                    <li><time>Aug 2026</time><p><strong>SGA</strong> accepted at <strong>Findings of EMNLP 2026</strong> (Budapest, Oct 24–29). <a href="projects/sga/">Project page</a></p></li>
                    <li><time>Jul 2026</time><p>SGA released on <a href="https://arxiv.org/abs/2607.18116"{EXT}>arXiv</a>, in collaboration with KAUST.</p></li>
                    <li><time>Jun 2026</time><p><strong>NOWA</strong> presented as an <strong>Oral</strong> at CVPR 2026 (Session 1B: Visual Security, Denver).</p></li>
                    <li><time>Feb 2026</time><p>NOWA accepted at <strong>CVPR 2026</strong> as an Oral presentation.</p></li>
                    <li><time>May 2025</time><p>MambaStyle released on <a href="https://arxiv.org/abs/2505.15822"{EXT}>arXiv</a>.</p></li>
                </ul>
            </div>
        </section>

        <section class="section" id="experience">
            <div class="wrap">
                <div class="section-head"><div><div class="eyebrow">Background</div><h2>Experience &amp; education</h2></div></div>
                <div class="two-col">
                    <div>
                        <h3 class="col-title">Research experience</h3>
                        <ul class="timeline">
                            <li>
                                <h4>Research Intern (on-site, two stays)</h4>
                                <div class="where">Rice University · Computational Imaging Lab</div>
                                <div class="when">Houston, TX · most recently Apr – Oct 2025 · Prof. Ashok Veeraraghavan</div>
                                <p class="note">Proposed DepthShield (IEEE TPAMI 2026) and co-developed NOWA (CVPR 2026 Oral). Built and calibrated the phase-mask prototypes for both.</p>
                            </li>
                            <li>
                                <h4>Research Intern (virtual)</h4>
                                <div class="where">KAUST</div>
                                <div class="when">Prof. Bernard Ghanem · Dr. Carlos Hinojosa</div>
                                <p class="note">SGA (EMNLP 2026 Findings) and MambaStyle.</p>
                            </li>
                            <li>
                                <h4>Graduate Researcher</h4>
                                <div class="where">HDSP Group · Universidad Industrial de Santander</div>
                                <div class="when">2020 – present · Prof. Henry Arguello</div>
                                <p class="note">Learned coded apertures, lenses and networks for depth, scene captioning and face de-identification, with coded-aperture, stereo and deformable-mirror lab setups.</p>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="col-title">Education</h3>
                        <ul class="timeline">
                            <li>
                                <h4>Ph.D. in Computer Science</h4>
                                <div class="where">Universidad Industrial de Santander</div>
                                <div class="when">2022 – 2027 · expected graduation April 2027</div>
                                <p class="note">Thesis: <em>Optical Privacy System Design to Enhance Human De-identification</em>. Advisor: Prof. Henry Arguello.</p>
                            </li>
                            <li>
                                <h4>M.Sc. in Computer Science</h4>
                                <div class="where">Universidad Industrial de Santander</div>
                                <div class="when">2020 – 2022</div>
                            </li>
                            <li>
                                <h4>B.Sc. in Computer Science</h4>
                                <div class="where">Universidad Industrial de Santander</div>
                                <div class="when">2015 – 2020</div>
                            </li>
                        </ul>
                        <h3 class="col-title" style="margin-top: 40px;">Skills</h3>
                        <ul class="plain-list skills">
                            <li><span>ML / Vision</span><span>CNNs, Transformers, GANs (StyleGAN), state-space models (Mamba), LLM agents, end-to-end differentiable optics, depth estimation, image forensics</span></li>
                            <li><span>Optics</span><span>Phase-mask and diffractive optics design, coded apertures, deformable mirrors, optical calibration, camera prototyping and real-data capture</span></li>
                            <li><span>Code</span><span>Python, PyTorch, JAX, TensorFlow, OpenCV, NumPy, SciPy, MATLAB, C++, Julia</span></li>
                            <li><span>Tools</span><span>Git, Docker, LaTeX, Linux / HPC clusters</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <section class="section" id="awards">
            <div class="wrap">
                <div class="two-col">
                    <div>
                        <div class="section-head"><div><div class="eyebrow">Recognition</div><h2>Awards &amp; fellowships</h2></div></div>
                        <ul class="plain-list">
                            <li><span>2026</span><span><strong>Oral presentation</strong>, CVPR 2026 (NOWA)</span></li>
                            <li><span>2022</span><span><strong>Best Paper Award</strong>, IEEE ICIP 2022</span></li>
                            <li><span>2023 – 2026</span><span><strong>Merit-Based Doctoral Fellowship</strong>, Universidad Industrial de Santander</span></li>
                            <li><span>2020 – 2022</span><span><strong>Merit-Based Graduate Fellowship</strong>, Universidad Industrial de Santander</span></li>
                            <li><span>2015 – 2020</span><span><strong>Ser Pilo Paga Scholarship</strong>, ICETEX (national merit scholarship)</span></li>
                        </ul>
                    </div>
                    <div id="service">
                        <div class="section-head"><div><div class="eyebrow">Community</div><h2>Service &amp; presentations</h2></div></div>
                        <ul class="plain-list">
                            <li><span>Reviewer</span><span>CVPR, ICCV, ECCV, IEEE TPAMI, IEEE TCI</span></li>
                            <li><span>Oct 2026</span><span><strong>EMNLP 2026</strong> (Findings), Budapest: <a href="projects/sga/">SGA</a></span></li>
                            <li><span>Jun 2026</span><span><strong>CVPR 2026</strong>, Denver: NOWA (Oral)</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    </main>

'''

PRIV_EXTRA = '''
                        <ul>
                            <li>CVPR 2024 (first author)</li>
                            <li>Learning to Describe Scenes via Privacy-Aware Designed Optical Lens, IEEE TCI 2024</li>
                            <li>Optics lens design for privacy-preserving scene captioning, ICIP 2022 Best Paper</li>
                        </ul>'''

def theme(eyebrow, title, cards, first=False):
    top = '' if first else ' style="margin-top: 56px;"'
    return f'''                <div class="section-head"{top}><div><div class="eyebrow">{eyebrow}</div><h2>{title}</h2></div></div>
                <div class="research-grid pair">
{cards}                </div>
'''


research = f'''
    <main>
        <header class="hero page-hero">
            <div class="wrap">
                <div class="eyebrow">Research</div>
                <h1>Projects</h1>
                <p class="hero-pitch">
                    My research combines optics and deep learning to build cameras that protect privacy and authenticity at capture time,
                    and more recently LLM agents and generative models for editing and verifying visual content.
                    Every project below is backed by a paper; see <a href="publications.html">Publications</a> for the full list.
                </p>
            </div>
        </header>

        <section class="section">
            <div class="wrap">
{theme('Authenticity', 'Images that can prove they are real', render(DEPTH_SHIELD) + render(NOWA), first=True)}{theme('Privacy', 'Cameras that protect identity at capture', render(PRIV, PRIV_EXTRA))}{theme('Generative AI', 'Generative models whose results can be checked', render(SGA) + render(MAMBA))}{theme('Computational imaging', 'Learned optics for depth', render(DEPTH))}            </div>
        </section>

        <section class="section">
            <div class="wrap">
                <div class="section-head"><div><div class="eyebrow">People</div><h2>Collaborations</h2></div></div>
                <ul class="plain-list">
                    <li><span>UIS</span><span><strong>HDSP Group</strong>, Universidad Industrial de Santander (Colombia). Primary affiliation, Prof. Henry Arguello.</span></li>
                    <li><span>KAUST</span><span><strong>KAUST</strong> (Saudi Arabia). Prof. Bernard Ghanem and Dr. Carlos Hinojosa: SGA, MambaStyle, CVPR 2024.</span></li>
                    <li><span>Rice</span><span><strong>Rice University</strong> (USA). Computational Imaging Lab, Prof. Ashok Veeraraghavan: NOWA, DepthShield.</span></li>
                </ul>
            </div>
        </section>
    </main>

'''


def pub(title, authors, venue, badges, links, first=False):
    authors = authors.replace('J Lopez', '<span class="me">J Lopez</span>')
    b = ''.join(f'<span class="badge {c}">{t}</span>' for t, c in badges)
    l = ''.join(f'<a href="{h}"{EXT if h.startswith("http") else ""}>{t}</a>' for t, h in links)
    return f'''                <article class="pub{" first" if first else ""}">
                    <h3>{title}</h3>
                    <p class="authors">{authors}</p>
                    <p class="venue">{venue}</p>
                    <div class="pub-meta">{b}{l}</div>
                </article>
'''


PUBS = [
    ('2026', [
        pub('DepthShield: Optical Depth Encoding for Image Tampering Detection',
            'J Lopez, E Vargas, J Wang, S S Khan, H Arguello, A Veeraraghavan',
            'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI), 2026',
            [('Journal', '')], [('Project page', 'projects/depthshield/'), ('Paper', 'https://ieeexplore.ieee.org/document/11777669')], True),
        pub('SGA: Plug &amp; Play Geometric Verification for Educational Video Synthesis',
            'J Lopez, C Hinojosa, B Ghanem',
            'Findings of the Association for Computational Linguistics: EMNLP 2026, pp. 9533–9549',
            [('Conference', 'violet'), ('Findings', 'gray')], [('Project page', 'projects/sga/'), ('Paper', 'https://aclanthology.org/2026.findings-emnlp.454/'), ('arXiv', 'https://arxiv.org/abs/2607.18116')], True),
        pub('NOWA: Null-space Optical Watermark for Invisible Capture Fingerprinting and Tamper Localization',
            'E Vargas, J Lopez, H Arguello, A Veeraraghavan',
            'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2026',
            [('Conference', 'violet'), ('Oral', 'gold')],
            [('Paper', 'https://openaccess.thecvf.com/content/CVPR2026/papers/Vargas_NOWA_Null-space_Optical_Watermark_for_Invisible_Capture_Fingerprinting_and_Tamper_CVPR_2026_paper.pdf'), ('arXiv', 'https://arxiv.org/abs/2512.22501')]),
    ]),
    ('2025', [
        pub('MambaStyle: Efficient StyleGAN Inversion for Real Image Editing with State-Space Models',
            'J Lopez, C Hinojosa, H Arguello, B Ghanem', 'arXiv preprint, 2025',
            [('Preprint', 'gray')], [('arXiv', 'https://arxiv.org/abs/2505.15822')], True),
    ]),
    ('2024', [
        pub('Privacy-preserving Optics for Enhancing Protection in Face De-identification',
            'J Lopez, C Hinojosa, H Arguello, B Ghanem',
            'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2024',
            [('Conference', 'violet')],
            [('Project page', 'projects/privacy-optics/'), ('Paper', 'https://openaccess.thecvf.com/content/CVPR2024/html/Lopez_Privacy-Preserving_Optics_for_Enhancing_Protection_in_Face_De-Identification_CVPR_2024_paper.html'), ('arXiv', 'https://arxiv.org/abs/2404.00777')], True),
        pub('Depth Estimation from a Single Optical Encoded Image using a Learned Colored-Coded Aperture',
            'J Lopez, E Vargas, H Arguello', 'IEEE Transactions on Computational Imaging, 2024',
            [('Journal', '')], [('Paper', 'https://doi.org/10.1109/TCI.2024.3396700'), ('arXiv', 'https://arxiv.org/abs/2309.08033')], True),
        pub('Learning to Describe Scenes via Privacy-Aware Designed Optical Lens',
            'P Arguello, J Lopez, K Sanchez, C Hinojosa, F Rojas-Morales, H Arguello',
            'IEEE Transactions on Computational Imaging, 2024', [('Journal', '')], [('Paper', 'https://doi.org/10.1109/TCI.2024.3426975')]),
        pub('Low-Cost Stereoscopic Optical-Coding Design for Depth Estimation Using End-to-End Optimization',
            'J Lopez, E Vargas, A Jerez, H Arguello', 'European Conference on Computer Vision Workshops (ECCVW), 2024',
            [('Workshop', 'violet')], [('Paper', 'https://link.springer.com/chapter/10.1007/978-3-031-91838-4_25')], True),
        pub('Privacy-Preserving Deep Learning Using Deformable Operators for Secure Task Learning',
            'F Perez, J Lopez, H Arguello',
            'IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), 2024',
            [('Conference', 'violet')], [('Paper', 'https://ieeexplore.ieee.org/document/10447333')]),
    ]),
    ('2022', [
        pub('Optics Lens Design for Privacy-Preserving Scene Captioning',
            'P Arguello, J Lopez, C Hinojosa, H Arguello',
            'IEEE International Conference on Image Processing (ICIP), 2022',
            [('Conference', 'violet'), ('Best Paper Award', 'gold')], [('Paper', 'https://ieeexplore.ieee.org/document/9897290')]),
    ]),
    ('2021', [
        pub('Efficient Subspace Clustering of Hyperspectral Images using Similarity-Constrained Sampling',
            'J Lopez, C Hinojosa, H Arguello', 'Journal of Applied Remote Sensing, 2021', [('Journal', '')], [('Paper', 'https://doi.org/10.1117/1.JRS.15.036507')], True),
        pub('Fast Subspace Clustering Algorithm with Efficient Similarity-Constrained Sampling for Hyperspectral Images',
            'J Lopez, C Hinojosa, H Arguello',
            'IEEE International Workshop on Machine Learning for Signal Processing (MLSP), 2021',
            [('Conference', 'violet')], [('Paper', 'https://ieeexplore.ieee.org/document/9596472')], True),
    ]),
]

pubs_html = ''.join(f'                <h2 class="pub-year">{y}</h2>\n' + ''.join(items) for y, items in PUBS)
publications = f'''
    <main>
        <header class="hero page-hero">
            <div class="wrap">
                <div class="eyebrow">Publications</div>
                <h1>Papers</h1>
                <p class="hero-pitch">Journal articles, conference papers and preprints, newest first. A blue bar marks first-author papers.</p>
            </div>
        </header>

        <section class="section">
            <div class="wrap">
{pubs_html}
                <div class="metrics">
                    <div><b>80</b><span>citations</span></div>
                    <div><b>5</b><span>h-index</span></div>
                    <div><b>4</b><span>i10-index</span></div>
                    <a href="{SCHOLAR}"{EXT}>Google Scholar profile →</a>
                </div>
            </div>
        </section>
    </main>

'''


def redirect(target):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jhon Lopez</title>
    <meta http-equiv="refresh" content="0; url={target}">
    <link rel="canonical" href="https://jhedlp.github.io/{target}">
    {THEME_JS}
    <link rel="icon" href="images/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <p class="redirect">This page has moved. <a href="{target}">Continue to the new page →</a></p>
</body>
</html>
'''


PERSON_LD = '\n    <script type="application/ld+json">' + json.dumps({
    '@context': 'https://schema.org', '@type': 'Person',
    'name': 'Jhon Edinson Lopez Duran', 'alternateName': 'Jhon Lopez', 'url': SITE,
    'image': SITE + 'images/Photo.jpg', 'email': 'mailto:' + EMAIL,
    'jobTitle': 'Ph.D. Candidate in Computer Science',
    'affiliation': {'@type': 'CollegeOrUniversity', 'name': 'Universidad Industrial de Santander'},
    'knowsAbout': ['Computer vision', 'Computational imaging', 'Generative AI', 'AI safety', 'Image forensics', 'Privacy-preserving optics'],
    'sameAs': [SCHOLAR, GITHUB, LINKEDIN, X],
}) + '</script>'

files = {
    'index.html': page('Jhon Edinson Lopez Duran · Computer Vision, Generative AI & AI Safety',
                       'Ph.D. candidate in computer vision, computational imaging, generative AI and AI safety: cameras that protect identity at capture, images that prove they are real, and generative models whose results can be checked. IEEE TPAMI 2026, CVPR 2026 Oral, CVPR 2024, EMNLP 2026 Findings.', home, extra=PERSON_LD),
    'projects.html': page('Research · Jhon Lopez', 'Research projects of Jhon Edinson Lopez Duran: image authenticity (DepthShield, NOWA), privacy-preserving optics, verifiable generative AI (SGA, MambaStyle) and learned optics for depth.', research, path='projects.html'),
    'publications.html': page('Publications · Jhon Lopez', 'Publications of Jhon Edinson Lopez Duran: IEEE TPAMI, CVPR, EMNLP Findings, IEEE TCI, ECCV Workshops, ICASSP, ICIP (Best Paper).', publications, path='publications.html'),
    'about.html': redirect('index.html'),
    'education.html': redirect('index.html#experience'),
    'talks.html': redirect('index.html#service'),
    'contact.html': redirect('index.html#contact'),
}
PAGES = ['', 'projects.html', 'publications.html'] + sorted(
    f'projects/{d}/' for d in os.listdir(os.path.join(ROOT, 'projects')) if os.path.isfile(os.path.join(ROOT, 'projects', d, 'index.html')))
files['sitemap.xml'] = ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                        + ''.join(f'  <url><loc>{SITE}{u}</loc><lastmod>{TODAY}</lastmod></url>\n' for u in PAGES) + '</urlset>\n')
for name, html in files.items():
    with open(os.path.join(ROOT, name), 'w') as f:
        f.write(html)
print('wrote', ', '.join(files))
