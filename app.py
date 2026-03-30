import streamlit as st
import requests
from datetime import datetime
import textwrap

# --- PAGE CONFIGURATION ---
st.set_page_config(
    page_title="Anant Vijay | Portfolio",
    page_icon="🎮",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# --- CONSTANTS & SETTINGS ---
GITHUB_USERNAME = "Delfrost"
NAME = "Anant Vijay"
ROLE = "Computer Science Engineer | Game Developer"
DESCRIPTION = """
Passionate Computer Science Engineer specializing in Game Development (Unity/C#) and Software Engineering. 
Experienced in building immersive games, robust web applications, and exploring cybersecurity concepts. 
Based in Vadodara, Gujarat.
"""
LINKEDIN_URL = "https://www.linkedin.com/in/anant-vijay-893132269/"
GITHUB_URL = f"https://github.com/{GITHUB_USERNAME}"
EMAIL = "anantvijay239@gmail.com"

# Language colors (GitHub style)
LANG_COLORS = {
    "C#": "#178600", "Python": "#3572A5", "Java": "#b07219",
    "JavaScript": "#f1e05a", "TypeScript": "#3178c6", "C++": "#f34b7d",
    "HTML": "#e34c26", "CSS": "#563d7c", "C": "#555555",
    "GDScript": "#355570", "ShaderLab": "#222c37", "Shell": "#89e051",
    "Lua": "#000080", "Rust": "#dea584", "Go": "#00ADD8",
}

# --- CUSTOM CSS ---
st.markdown("""
<style>
    /* Import Fonts */
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
    
    /* Hide Streamlit UI */
    #MainMenu, footer, header {visibility: hidden;}
    [data-testid="stSidebarCollapsedControl"], section[data-testid="stSidebar"] {display: none;}
    
    /* ========== ANIMATIONS ========== */
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes fadeInLeft {
        from { opacity: 0; transform: translateX(-30px); }
        to { opacity: 1; transform: translateX(0); }
    }
    
    @keyframes fadeInRight {
        from { opacity: 0; transform: translateX(30px); }
        to { opacity: 1; transform: translateX(0); }
    }
    
    @keyframes glow {
        0%, 100% { box-shadow: 0 0 5px rgba(0, 240, 255, 0.2), 0 0 10px rgba(0, 240, 255, 0.1); }
        50% { box-shadow: 0 0 20px rgba(0, 240, 255, 0.5), 0 0 40px rgba(0, 240, 255, 0.2); }
    }
    
    @keyframes typing {
        from { width: 0; }
        to { width: 100%; }
    }
    
    @keyframes blink {
        50% { border-color: transparent; }
    }
    
    @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 0.4; }
        50% { opacity: 1; }
    }
    
    @keyframes shimmer {
        0% { background-position: -200% center; }
        100% { background-position: 200% center; }
    }
    
    @keyframes borderGlow {
        0%, 100% { border-color: rgba(0, 240, 255, 0.15); }
        50% { border-color: rgba(168, 85, 247, 0.3); }
    }
    
    @keyframes rotateGradient {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    @keyframes scaleIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
    }

    @keyframes dotPulse {
        0%, 100% { box-shadow: 0 0 4px rgba(0, 240, 255, 0.4); }
        50% { box-shadow: 0 0 12px rgba(0, 240, 255, 0.9), 0 0 24px rgba(0, 240, 255, 0.3); }
    }

    @keyframes lineGrow {
        from { height: 0; }
        to { height: 100%; }
    }

    /* ========== BASE ========== */
    .stApp {
        background: #06080d;
        background-image:
            radial-gradient(ellipse at 15% 10%, rgba(0, 240, 255, 0.04) 0%, transparent 50%),
            radial-gradient(ellipse at 85% 20%, rgba(168, 85, 247, 0.04) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 80%, rgba(245, 158, 11, 0.03) 0%, transparent 50%);
        background-attachment: fixed;
        color: #e2e8f0;
        font-family: 'Inter', sans-serif;
    }
    
    /* Dot grid overlay */
    .stApp::before {
        content: '';
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background-image: radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px);
        background-size: 30px 30px;
        pointer-events: none;
        z-index: 0;
    }
    
    .main .block-container {
        padding-top: 1rem;
        max-width: 1400px;
    }
    
    /* ========== TERMINAL NAV ========== */
    .term-nav {
        background: rgba(15, 20, 30, 0.6);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 16px;
        padding: 0.9rem 2rem;
        margin-bottom: 3rem;
        font-size: 0.85rem;
        color: #64748b;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.04);
        animation: fadeInUp 0.8s ease-out;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-family: 'JetBrains Mono', monospace;
        position: relative;
        overflow: hidden;
    }
    
    .term-nav::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.3), rgba(168, 85, 247, 0.3), transparent);
    }
    
    .term-dots {
        display: flex;
        gap: 6px;
        margin-right: 1rem;
    }
    .term-dot {
        width: 10px; height: 10px;
        border-radius: 50%;
        display: inline-block;
    }
    .term-dot-red { background: #ff5f56; }
    .term-dot-yellow { background: #ffbd2e; }
    .term-dot-green { background: #27c93f; }
    
    .term-prompt { color: #00f0ff; font-weight: 600; }
    .term-path { color: #a855f7; }
    .term-branch { color: #f59e0b; }
    
    /* ========== HERO ========== */
    .hero-title {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 4.2rem;
        font-weight: 700;
        margin-bottom: 0.8rem;
        letter-spacing: -0.03em;
        animation: fadeInUp 0.8s ease-out 0.1s backwards;
        line-height: 1.1;
        background: linear-gradient(135deg, #e2e8f0 0%, #00f0ff 50%, #a855f7 100%);
        background-size: 200% auto;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        animation: fadeInUp 0.8s ease-out 0.1s backwards, shimmer 6s linear infinite;
    }
    
    .hero-prefix {
        display: block;
        font-family: 'JetBrains Mono', monospace;
        font-size: 1rem;
        color: #00f0ff;
        margin-bottom: 0.5rem;
        opacity: 0.7;
        animation: fadeInUp 0.8s ease-out backwards;
        -webkit-text-fill-color: #00f0ff;
        background: none;
        -webkit-background-clip: unset;
    }
    
    .hero-subtitle {
        font-family: 'JetBrains Mono', monospace;
        font-size: 1.1rem;
        margin-bottom: 1.5rem;
        font-weight: 500;
        animation: fadeInUp 0.8s ease-out 0.2s backwards;
        background: linear-gradient(90deg, #a855f7, #00f0ff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }
    
    .hero-desc {
        font-size: 1rem;
        line-height: 1.9;
        color: #94a3b8;
        max-width: 650px;
        border-left: 2px solid rgba(0, 240, 255, 0.2);
        padding-left: 1.5rem;
        margin-bottom: 2rem;
        animation: fadeInUp 0.8s ease-out 0.3s backwards;
        position: relative;
    }
    
    .hero-desc::before {
        content: '';
        position: absolute;
        left: -2px; top: 0;
        width: 2px;
        height: 100%;
        background: linear-gradient(180deg, #00f0ff, #a855f7);
        opacity: 0.6;
    }
    
    /* ========== BUTTONS ========== */
    .hero-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        color: #00f0ff;
        border: 1.5px solid rgba(0, 240, 255, 0.4);
        border-radius: 8px;
        padding: 0.65rem 1.8rem;
        font-family: 'JetBrains Mono', monospace;
        font-weight: 600;
        font-size: 0.85rem;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        animation: fadeInUp 0.8s ease-out 0.4s backwards;
        position: relative;
        overflow: hidden;
        letter-spacing: 0.02em;
        text-decoration: none;
        cursor: pointer;
    }
    
    .hero-btn:hover {
        background: rgba(0, 240, 255, 0.08);
        box-shadow: 0 0 25px rgba(0, 240, 255, 0.15), inset 0 0 25px rgba(0, 240, 255, 0.05);
        border-color: rgba(0, 240, 255, 0.7);
        transform: translateY(-2px);
        color: #00f0ff;
    }

    .hero-btn.resume {
        color: #a855f7;
        border-color: rgba(168, 85, 247, 0.4);
    }
    
    .hero-btn.resume:hover {
        background: rgba(168, 85, 247, 0.08);
        box-shadow: 0 0 25px rgba(168, 85, 247, 0.15), inset 0 0 25px rgba(168, 85, 247, 0.05);
        border-color: rgba(168, 85, 247, 0.7);
        color: #a855f7;
    }
    
    /* ========== SECTIONS ========== */
    .section-head {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 2.4rem;
        font-weight: 700;
        color: #e2e8f0;
        margin: 4rem 0 0.5rem 0;
        animation: fadeInUp 0.8s ease-out;
        position: relative;
        display: inline-block;
    }
    
    .section-head .accent {
        background: linear-gradient(135deg, #00f0ff, #a855f7);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }
    
    .section-num {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.9rem;
        color: #00f0ff;
        opacity: 0.5;
        margin-right: 0.8rem;
    }
    
    .section-subtitle {
        color: #64748b;
        font-size: 0.95rem;
        margin-bottom: 2.5rem;
        animation: fadeInUp 0.8s ease-out;
        font-family: 'Inter', sans-serif;
    }
    
    /* ========== GLASS CARD ========== */
    .glass-card {
        background: rgba(15, 20, 30, 0.5);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.05);
        border-radius: 16px;
        padding: 1.8rem;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
    }
    
    .glass-card::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent);
    }
    
    .glass-card:hover {
        border-color: rgba(0, 240, 255, 0.2);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 240, 255, 0.05);
        transform: translateY(-4px);
    }
    
    /* ========== SKILLS ========== */
    .skills-container {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;
        margin-top: 2rem;
    }
    
    .skill-box {
        background: rgba(15, 20, 30, 0.5);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.05);
        border-radius: 16px;
        padding: 1.8rem;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
        animation: fadeInUp 0.6s ease-out backwards;
    }
    
    .skill-box::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent);
    }
    
    .skill-box:nth-child(1) { animation-delay: 0.1s; }
    .skill-box:nth-child(2) { animation-delay: 0.2s; }
    .skill-box:nth-child(3) { animation-delay: 0.3s; }
    .skill-box:nth-child(4) { animation-delay: 0.4s; }
    
    .skill-box:hover {
        border-color: rgba(0, 240, 255, 0.2);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 240, 255, 0.05);
        transform: translateY(-4px);
    }
    
    .skill-icon {
        font-size: 1.6rem;
        margin-bottom: 0.8rem;
    }
    
    .skill-title {
        color: #e2e8f0;
        font-size: 1rem;
        font-weight: 600;
        margin-bottom: 1rem;
        font-family: 'Space Grotesk', sans-serif;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .skill-title-accent {
        color: #00f0ff;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.8rem;
        opacity: 0.6;
    }
    
    .skill-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }
    
    .skill-tag {
        background: rgba(0, 240, 255, 0.05);
        color: #94a3b8;
        border: 1px solid rgba(255, 255, 255, 0.06);
        padding: 0.4rem 0.9rem;
        border-radius: 8px;
        font-size: 0.8rem;
        transition: all 0.3s;
        cursor: default;
        font-family: 'JetBrains Mono', monospace;
    }
    
    .skill-tag:hover {
        background: rgba(0, 240, 255, 0.1);
        color: #00f0ff;
        border-color: rgba(0, 240, 255, 0.3);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 240, 255, 0.1);
    }
    
    /* ========== PROJECTS ========== */
    .project-card {
        background: rgba(15, 20, 30, 0.5);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.05);
        border-radius: 16px;
        overflow: hidden;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        margin-bottom: 1.5rem;
        height: 100%;
        display: flex;
        flex-direction: column;
        animation: fadeInUp 0.6s ease-out backwards;
        position: relative;
        perspective: 1000px;
    }
    
    .project-card::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 2px;
        background: linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.3), rgba(168, 85, 247, 0.3), transparent);
        opacity: 0;
        transition: opacity 0.4s;
    }
    
    .project-card:hover::before {
        opacity: 1;
    }
    
    .project-card:hover {
        border-color: rgba(0, 240, 255, 0.15);
        box-shadow: 0 16px 48px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0, 240, 255, 0.05);
        transform: translateY(-6px) rotateX(2deg);
    }
    
    .project-head {
        background: rgba(6, 8, 13, 0.5);
        border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        padding: 1rem 1.5rem;
        display: flex;
        align-items: center;
        gap: 0.7rem;
    }
    
    .project-icon {
        width: 32px; height: 32px;
        background: linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(168, 85, 247, 0.1));
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.9rem;
    }
    
    .project-title {
        color: #e2e8f0;
        font-size: 1.1rem;
        font-weight: 600;
        margin: 0;
        font-family: 'Space Grotesk', sans-serif;
    }
    
    .project-body {
        padding: 1.5rem;
        flex-grow: 1;
        display: flex;
        flex-direction: column;
    }
    
    .project-desc {
        color: #94a3b8;
        font-size: 0.88rem;
        line-height: 1.7;
        margin-bottom: 1.2rem;
        flex-grow: 1;
    }
    
    .project-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 1.2rem;
    }
    
    .meta-tag {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        color: #64748b;
        padding: 0.3rem 0.8rem;
        border-radius: 20px;
        font-size: 0.75rem;
        font-family: 'JetBrains Mono', monospace;
    }
    
    .meta-game { border-color: rgba(168, 85, 247, 0.3); color: #a855f7; background: rgba(168, 85, 247, 0.05); }
    .meta-web { border-color: rgba(0, 240, 255, 0.3); color: #00f0ff; background: rgba(0, 240, 255, 0.05); }
    .meta-tool { border-color: rgba(245, 158, 11, 0.3); color: #f59e0b; background: rgba(245, 158, 11, 0.05); }
    .meta-other { border-color: rgba(100, 116, 139, 0.3); color: #94a3b8; background: rgba(100, 116, 139, 0.05); }
    
    .lang-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        display: inline-block;
        margin-right: 4px;
        vertical-align: middle;
    }
    
    .project-link {
        width: 100%;
        background: rgba(0, 240, 255, 0.03);
        color: #94a3b8;
        border: 1px solid rgba(255, 255, 255, 0.06);
        padding: 0.75rem;
        border-radius: 10px;
        font-size: 0.85rem;
        font-family: 'JetBrains Mono', monospace;
        cursor: pointer;
        transition: all 0.3s;
        text-decoration: none;
        display: block;
        text-align: center;
        letter-spacing: 0.02em;
    }
    
    .project-link:hover {
        background: rgba(0, 240, 255, 0.08);
        border-color: rgba(0, 240, 255, 0.3);
        color: #00f0ff;
        box-shadow: 0 4px 16px rgba(0, 240, 255, 0.1);
    }
    
    .project-stats {
        display: flex;
        gap: 1.2rem;
        margin-top: auto;
        padding-top: 1rem;
        border-top: 1px solid rgba(255, 255, 255, 0.04);
        font-size: 0.8rem;
        color: #64748b;
        font-family: 'JetBrains Mono', monospace;
    }
    .stat-item {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        transition: color 0.2s;
    }
    .stat-item:hover { color: #00f0ff; }
    
    /* ========== TIMELINE ========== */
    .timeline-item {
        border-left: 2px solid rgba(0, 240, 255, 0.1);
        padding-left: 2rem;
        margin-bottom: 2.5rem;
        position: relative;
        animation: fadeInLeft 0.8s ease-out backwards;
    }
    .timeline-item::before {
        content: '';
        position: absolute;
        left: -7px;
        top: 6px;
        width: 12px;
        height: 12px;
        background: #00f0ff;
        border-radius: 50%;
        animation: dotPulse 2.5s infinite ease-in-out;
    }
    .timeline-item::after {
        content: '';
        position: absolute;
        left: -3px;
        top: 10px;
        width: 4px;
        height: calc(100% + 1rem);
        background: linear-gradient(180deg, rgba(0, 240, 255, 0.2), transparent);
        border-radius: 2px;
    }
    .timeline-date {
        color: #00f0ff;
        font-size: 0.82rem;
        margin-bottom: 0.5rem;
        font-family: 'JetBrains Mono', monospace;
        opacity: 0.7;
    }
    .timeline-title {
        color: #e2e8f0;
        font-size: 1.15rem;
        font-weight: 600;
        margin-bottom: 0.4rem;
        font-family: 'Space Grotesk', sans-serif;
    }
    .timeline-company {
        color: #a855f7;
        font-weight: 500;
    }
    .timeline-desc {
        color: #94a3b8;
        font-size: 0.92rem;
        line-height: 1.7;
    }
    
    /* ========== CONTACT ========== */
    .contact-box {
        background: rgba(15, 20, 30, 0.5);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.05);
        border-radius: 16px;
        padding: 2rem;
        text-align: center;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        animation: fadeInUp 0.6s ease-out backwards;
        position: relative;
        overflow: hidden;
    }
    
    .contact-box::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent);
    }
    
    .contact-box:hover {
        border-color: rgba(0, 240, 255, 0.2);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 240, 255, 0.05);
        transform: translateY(-4px);
    }
    
    .contact-icon {
        font-size: 1.8rem;
        margin-bottom: 0.8rem;
    }
    
    .contact-label {
        color: #e2e8f0;
        font-size: 0.95rem;
        font-weight: 600;
        margin-bottom: 0.4rem;
        font-family: 'Space Grotesk', sans-serif;
    }
    
    .contact-val {
        color: #64748b;
        font-size: 0.88rem;
        font-family: 'JetBrains Mono', monospace;
    }
    
    .contact-val a {
        color: #00f0ff;
        text-decoration: none;
        transition: all 0.3s;
        border-bottom: 1px solid transparent;
    }
    
    .contact-val a:hover {
        color: #a855f7;
        border-bottom-color: #a855f7;
    }
    
    /* ========== DIVIDER ========== */
    .custom-divider {
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.15), rgba(168, 85, 247, 0.15), transparent);
        margin: 4rem 0;
        position: relative;
    }
    .custom-divider::before {
        content: '';
        position: absolute;
        top: -1px;
        left: 50%;
        transform: translateX(-50%);
        width: 40px;
        height: 3px;
        background: linear-gradient(90deg, #00f0ff, #a855f7);
        border-radius: 2px;
    }
    
    /* ========== STATS ========== */
    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 1.2rem;
        margin: 2rem 0;
    }
    
    .stat-card {
        background: rgba(15, 20, 30, 0.5);
        backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.05);
        border-radius: 16px;
        padding: 1.5rem;
        text-align: center;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        animation: scaleIn 0.6s ease-out backwards;
        position: relative;
        overflow: hidden;
    }
    
    .stat-card::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent);
    }
    
    .stat-card:hover {
        border-color: rgba(0, 240, 255, 0.2);
        transform: translateY(-4px);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    }
    
    .stat-number {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 2.2rem;
        font-weight: 700;
        background: linear-gradient(135deg, #00f0ff, #a855f7);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: 0.3rem;
    }
    
    .stat-label {
        color: #64748b;
        font-size: 0.82rem;
        font-family: 'JetBrains Mono', monospace;
        text-transform: uppercase;
        letter-spacing: 0.1em;
    }
    

    
    /* Multiselect */
    .stMultiSelect > label {
        color: #64748b !important;
        font-size: 0.9rem !important;
    }
    
    /* ========== SCROLLBAR ========== */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(0, 240, 255, 0.15); border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: rgba(0, 240, 255, 0.3); }
    
    /* ========== AVATAR ========== */
    .avatar-container {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        animation: fadeInRight 1s ease-out;
    }
    .avatar-wrap {
        position: relative;
        display: inline-block;
    }
    .avatar-wrap::before {
        content: '';
        position: absolute;
        top: -6px; left: -6px; right: -6px; bottom: -6px;
        border-radius: 50%;
        background: conic-gradient(from 0deg, #00f0ff, #a855f7, #f59e0b, #00f0ff);
        animation: rotateGradient 4s linear infinite;
        z-index: -1;
        opacity: 0.5;
    }
    .avatar-img {
        border-radius: 50%;
        border: 4px solid #06080d;
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 100%;
    }
    .avatar-img:hover {
        transform: scale(1.05);
    }
    
    /* ========== FOOTER ========== */
    .footer {
        text-align: center;
        padding: 3rem 0;
        color: #334155;
        font-size: 0.82rem;
        font-family: 'JetBrains Mono', monospace;
    }
    .footer-gradient {
        background: linear-gradient(90deg, #00f0ff, #a855f7);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        font-weight: 600;
    }
    
    /* ========== RESPONSIVE ========== */
    @media (max-width: 768px) {
        .hero-title {
            font-size: 2.5rem;
        }
        .section-head {
            font-size: 1.8rem;
        }
        .skills-container {
            grid-template-columns: 1fr;
        }
        .stats-grid {
            grid-template-columns: repeat(2, 1fr);
        }
        .term-nav {
            padding: 0.6rem 1rem;
            font-size: 0.75rem;
        }
    }
    
    @media (max-width: 480px) {
        .hero-title {
            font-size: 2rem;
        }
        .stats-grid {
            grid-template-columns: 1fr;
        }
    }
</style>
""", unsafe_allow_html=True)

# --- HELPER FUNCTIONS ---

@st.cache_data(ttl=3600)
def fetch_github_repos(username):
    """Fetch public repositories from GitHub API."""
    url = f"https://api.github.com/users/{username}/repos?sort=updated&per_page=100"
    try:
        response = requests.get(url)
        if response.status_code == 200:
            return response.json()
        else:
            return []
    except Exception as e:
        return []

@st.cache_data(ttl=3600)
def fetch_github_user(username):
    """Fetch user data from GitHub API."""
    url = f"https://api.github.com/users/{username}"
    try:
        response = requests.get(url)
        if response.status_code == 200:
            return response.json()
        return {}
    except Exception:
        return {}

def get_category(repo):
    """Determine project category."""
    desc = (repo.get('description') or "").lower()
    lang = (repo.get('language') or "").lower()
    
    if 'c#' in lang or 'game' in desc or 'unity' in desc or 'godot' in desc:
        return 'Game Dev'
    
    if any(x in lang for x in ['html', 'css', 'javascript', 'typescript', 'php']) or \
       any(x in desc for x in ['react', 'node', 'web', 'site', 'app']):
        return 'Web Dev'
    
    if any(x in lang for x in ['python', 'java', 'c++', 'c']) or \
       any(x in desc for x in ['algorithm', 'system', 'tool', 'abap', 'sql']):
        return 'Software Eng'
        
    return 'Other'

def get_lang_color(lang):
    """Get GitHub-style language color."""
    return LANG_COLORS.get(lang, "#64748b")

# --- SECTIONS ---

def render_hero(user_data):
    st.markdown('''
    <div class="term-nav">
        <span class="term-dots">
            <span class="term-dot term-dot-red"></span>
            <span class="term-dot term-dot-yellow"></span>
            <span class="term-dot term-dot-green"></span>
        </span>
        <span class="term-prompt">❯</span>
        <span class="term-path">~/anant/portfolio</span>
        <span style="color: #334155; margin: 0 0.6rem;">·</span>
        <span class="term-branch">⎇ main</span>
        <span style="color: #334155; margin: 0 0.6rem;">·</span>
        <span style="color: #64748b;">✓ up to date</span>
    </div>
    ''', unsafe_allow_html=True)
    
    col1, col2 = st.columns([1.8, 1])
    
    with col1:
        st.markdown(f'''
        <div>
            <span class="hero-prefix">Welcome to my portfolio</span>
            <div class="hero-title">{NAME}</div>
        </div>
        ''', unsafe_allow_html=True)
        st.markdown(f'<div class="hero-subtitle">{ROLE}</div>', unsafe_allow_html=True)
        bio = user_data.get("bio") or DESCRIPTION
        st.markdown(f'<div class="hero-desc">{bio}</div>', unsafe_allow_html=True)
        
        st.markdown(f'''
        <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
            <a href="{GITHUB_URL}" target="_blank" class="hero-btn">⬡ GitHub</a>
            <a href="{LINKEDIN_URL}" target="_blank" class="hero-btn">◈ LinkedIn</a>
            <a href="https://drive.google.com/file/d/1xsyqeAMJZ1AeTiY2CaxRIPq2FPOpKnNn/view?usp=sharing" target="_blank" class="hero-btn resume">📄 View Resume</a>
        </div>
        ''', unsafe_allow_html=True)
            
    with col2:
        if user_data.get('avatar_url'):
            st.markdown(f'''
            <div class="avatar-container">
                <div class="avatar-wrap">
                    <img src="{user_data['avatar_url']}" class="avatar-img" width="280">
                </div>
            </div>
            ''', unsafe_allow_html=True)

def render_github_stats(user_data, repos):
    """Render GitHub stats counters."""
    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)
    
    total_stars = sum(r.get('stargazers_count', 0) for r in repos) if repos else 0
    total_forks = sum(r.get('forks_count', 0) for r in repos) if repos else 0
    public_repos = user_data.get('public_repos', len(repos) if repos else 0)
    followers = user_data.get('followers', 0)
    
    st.markdown(f'''
    <div class="stats-grid">
        <div class="stat-card" style="animation-delay: 0.1s;">
            <div class="stat-number">{public_repos}</div>
            <div class="stat-label">Repositories</div>
        </div>
        <div class="stat-card" style="animation-delay: 0.2s;">
            <div class="stat-number">{total_stars}</div>
            <div class="stat-label">Total Stars</div>
        </div>
        <div class="stat-card" style="animation-delay: 0.3s;">
            <div class="stat-number">{total_forks}</div>
            <div class="stat-label">Total Forks</div>
        </div>
        <div class="stat-card" style="animation-delay: 0.4s;">
            <div class="stat-number">{followers}</div>
            <div class="stat-label">Followers</div>
        </div>
    </div>
    ''', unsafe_allow_html=True)

def render_skills():
    st.markdown('<div class="section-head"><span class="section-num">01.</span>Tech <span class="accent">Stack</span></div>', unsafe_allow_html=True)
    st.markdown('<div class="section-subtitle">Technologies and tools I work with daily</div>', unsafe_allow_html=True)
    
    skills = {
        "Game Development": {"icon": "🎮", "items": ["Unity 3D", "Unity 2D", "C#", "Game Physics", "Level Design", "Godot"]},
        "Languages": {"icon": "⌨️", "items": ["Python", "Java", "C++", "JavaScript", "SQL", "ABAP"]},
        "Web & Mobile": {"icon": "🌐", "items": ["React Native", "HTML/CSS", "Node.js", "REST APIs", "Responsive Design"]},
        "Tools & Concepts": {"icon": "🛠️", "items": ["Git", "OOP", "Data Structures", "Database Design", "Version Control"]}
    }
    
    html = '<div class="skills-container">'
    for category, data in skills.items():
        html += f'''
        <div class="skill-box">
            <div class="skill-icon">{data["icon"]}</div>
            <div class="skill-title">{category} <span class="skill-title-accent">({len(data["items"])})</span></div>
            <div class="skill-tags">
        '''
        for skill in data["items"]:
            html += f'<span class="skill-tag">{skill}</span>'
        html += '</div></div>'
    html += '</div>'
    
    st.markdown(html, unsafe_allow_html=True)

def render_experience():
    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)
    st.markdown('<div class="section-head"><span class="section-num">02.</span>Experience & <span class="accent">Journey</span></div>', unsafe_allow_html=True)
    st.markdown('<div class="section-subtitle">My professional timeline and milestones</div>', unsafe_allow_html=True)
    
    experience = [
        {
            "title": "Game Developer",
            "company": "Indie / Freelance",
            "date": "2022 — Present",
            "desc": "Developing immersive 2D/3D games using Unity and C#. Implementing complex game mechanics, physics systems, and optimizing performance for various platforms."
        },
        {
            "title": "Computer Science Student",
            "company": "University",
            "date": "2020 — 2024",
            "desc": "Specializing in Software Engineering and Game Development. Leading the college coding club and organizing hackathons."
        }
    ]
    
    for i, job in enumerate(experience):
        st.markdown(f"""
        <div class="timeline-item" style="animation-delay: {i * 0.2}s;">
            <div class="timeline-date">{job['date']}</div>
            <div class="timeline-title">{job['title']} <span class="timeline-company">@ {job['company']}</span></div>
            <div class="timeline-desc">{job['desc']}</div>
        </div>
        """, unsafe_allow_html=True)

def render_projects(repos):
    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)
    st.markdown('<div class="section-head"><span class="section-num">03.</span>Featured <span class="accent">Projects</span></div>', unsafe_allow_html=True)
    st.markdown('<div class="section-subtitle">Recent work pulled from GitHub</div>', unsafe_allow_html=True)

    col_f1, col_f2 = st.columns([3, 1])
    with col_f2:
        all_langs = sorted(list(set([r['language'] for r in repos if r['language']])))
        selected_lang = st.multiselect("Filter by language", all_langs, key="lang_filter")

    filtered_repos = []
    for repo in repos:
        if selected_lang and repo['language'] not in selected_lang:
            continue
        filtered_repos.append(repo)

    if not filtered_repos:
        st.info("No projects match the current filters")
        return

    for i in range(0, len(filtered_repos), 2):
        cols = st.columns(2)
        for j in range(2):
            if i + j < len(filtered_repos):
                repo = filtered_repos[i + j]
                with cols[j]:
                    cat = get_category(repo)
                    meta_class = {
                        "Game Dev": "meta-game",
                        "Web Dev": "meta-web", 
                        "Software Eng": "meta-tool"
                    }.get(cat, "meta-other")
                    
                    desc = repo['description'] if repo['description'] else "No description available"
                    desc = textwrap.shorten(desc, width=110, placeholder="...")
                    
                    updated = datetime.strptime(repo['updated_at'], "%Y-%m-%dT%H:%M:%SZ").strftime("%b %Y")
                    stars = repo.get('stargazers_count', 0)
                    forks = repo.get('forks_count', 0)
                    lang = repo.get('language', 'Code')
                    lang_color = get_lang_color(lang) if lang else "#64748b"
                    
                    anim_delay = (i + j) * 0.1
                    
                    st.markdown(f"""
                    <div class="project-card" style="animation-delay: {anim_delay}s;">
                        <div class="project-head">
                            <div class="project-icon">📦</div>
                            <div class="project-title">{repo['name']}</div>
                        </div>
                        <div class="project-body">
                            <div class="project-meta">
                                <span class="meta-tag {meta_class}">{cat}</span>
                                <span class="meta-tag"><span class="lang-dot" style="background: {lang_color};"></span>{lang or 'Code'}</span>
                                <span class="meta-tag">{updated}</span>
                            </div>
                            <div class="project-desc">{desc}</div>
                            <div class="project-stats">
                                <span class="stat-item">⭐ {stars}</span>
                                <span class="stat-item">🍴 {forks}</span>
                            </div>
                            <a href="{repo['html_url']}" target="_blank" class="project-link">
                                View Repository →
                            </a>
                        </div>
                    </div>
                    """, unsafe_allow_html=True)

def render_contact():
    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)
    st.markdown('<div class="section-head"><span class="section-num">04.</span>Get in <span class="accent">Touch</span></div>', unsafe_allow_html=True)
    st.markdown('<div class="section-subtitle">Let\'s connect and build something amazing together</div>', unsafe_allow_html=True)
    
    col1, col2, col3 = st.columns(3)
    
    with col1:
        st.markdown(f"""
        <div class="contact-box" style="animation-delay: 0.1s;">
            <div class="contact-icon">✉️</div>
            <div class="contact-label">Email</div>
            <div class="contact-val">{EMAIL}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        st.markdown(f"""
        <div class="contact-box" style="animation-delay: 0.2s;">
            <div class="contact-icon">💼</div>
            <div class="contact-label">LinkedIn</div>
            <div class="contact-val"><a href="{LINKEDIN_URL}" target="_blank">Connect with me</a></div>
        </div>
        """, unsafe_allow_html=True)
    
    with col3:
        st.markdown(f"""
        <div class="contact-box" style="animation-delay: 0.3s;">
            <div class="contact-icon">🐙</div>
            <div class="contact-label">GitHub</div>
            <div class="contact-val"><a href="{GITHUB_URL}" target="_blank">@{GITHUB_USERNAME}</a></div>
        </div>
        """, unsafe_allow_html=True)

# --- MAIN ---

def main():
    user_data = fetch_github_user(GITHUB_USERNAME)
    repos = fetch_github_repos(GITHUB_USERNAME)
    
    render_hero(user_data)
    render_github_stats(user_data, repos)
    render_skills()
    render_experience()
    
    if repos:
        render_projects(repos)
    else:
        st.warning("Unable to load projects. Check your connection.")
        
    render_contact()
    
    # Footer
    st.markdown(f'''
    <div class="footer">
        <div class="custom-divider" style="margin-bottom: 2rem;"></div>
        Designed & Built by <span class="footer-gradient">{NAME}</span><br>
        <span style="font-size: 0.75rem; opacity: 0.5;">Python · Streamlit · GitHub API · © {datetime.now().year}</span>
    </div>
    ''', unsafe_allow_html=True)

if __name__ == "__main__":
    main()