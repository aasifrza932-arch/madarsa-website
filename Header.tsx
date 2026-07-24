@import "tailwindcss";

@layer utilities {
  .font-arabic {
    font-family: 'Amiri', serif;
  }
  .font-urdu {
    font-family: 'Noto Nastaliq Urdu', 'Amiri', serif;
    line-height: 2.2;
  }
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px;
}

/* Custom animations */
@keyframes pulseGlow {
  0%, 100% { opacity: 0.8; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.03); }
}

.animate-pulse-glow {
  animation: pulseGlow 4s infinite ease-in-out;
}

