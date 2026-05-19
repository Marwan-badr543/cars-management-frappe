frappe.ready(function() {
    // Inject ultra-premium, mind-blowing CSS
    const style = document.createElement('style');
    style.innerHTML = `
        /* Import Google Fonts */
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

        :root {
            --primary: #6366f1;
            --primary-glow: rgba(99, 102, 241, 0.6);
            --secondary: #ec4899;
            --secondary-glow: rgba(236, 72, 153, 0.6);
            --accent: #8b5cf6;
            --bg-color: #030712;
            --surface-color: rgba(17, 24, 39, 0.7);
            --border-color: rgba(255, 255, 255, 0.1);
            --text-main: #f8fafc;
            --text-muted: #94a3b8;
        }

        /* Full Page Animated Background */
        body {
            background-color: var(--bg-color) !important;
            background-image: 
                radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
                radial-gradient(at 100% 0%, rgba(236, 72, 153, 0.15) 0px, transparent 50%),
                radial-gradient(at 100% 100%, rgba(139, 92, 246, 0.15) 0px, transparent 50%),
                radial-gradient(at 0% 100%, rgba(14, 165, 233, 0.15) 0px, transparent 50%) !important;
            background-attachment: fixed !important;
            font-family: 'Outfit', sans-serif !important;
            color: var(--text-main) !important;
            margin: 0;
            min-height: 100vh;
        }
        
        /* Floating Orbs in Background */
        body::before, body::after {
            content: '';
            position: fixed;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            filter: blur(80px);
            z-index: -1;
            animation: float 20s infinite alternate;
        }
        
        body::before {
            background: rgba(99, 102, 241, 0.3);
            top: 10%;
            left: 20%;
        }
        
        body::after {
            background: rgba(236, 72, 153, 0.3);
            bottom: 10%;
            right: 20%;
            animation-delay: -10s;
        }

        @keyframes float {
            0% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(100px, 50px) scale(1.2); }
            100% { transform: translate(-50px, 100px) scale(0.8); }
        }

        /* The Main Form Container */
        .web-form-wrapper {
            background: var(--surface-color) !important;
            backdrop-filter: blur(24px) saturate(180%);
            -webkit-backdrop-filter: blur(24px) saturate(180%);
            border: 1px solid var(--border-color) !important;
            border-radius: 30px !important;
            padding: 4rem 3rem !important;
            box-shadow: 
                0 4px 6px -1px rgba(0, 0, 0, 0.1), 
                0 24px 48px -12px rgba(0, 0, 0, 0.5),
                inset 0 1px 0 rgba(255, 255, 255, 0.1) !important;
            margin: 4rem auto;
            max-width: 700px;
            position: relative;
            animation: slideUpFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            opacity: 0;
            transform: translateY(40px);
        }

        @keyframes slideUpFadeIn {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* Header Styling */
        .web-form-header h1 {
            font-family: 'Outfit', sans-serif !important;
            font-weight: 900 !important;
            font-size: 3.5rem !important;
            text-align: center;
            background: linear-gradient(to right, #a855f7, #ec4899, #ef4444);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 2rem !important;
            letter-spacing: -1px;
            line-height: 1.1;
        }
        
        .web-form-header h1::after {
            content: '✨';
            font-size: 2rem;
            vertical-align: super;
            margin-left: 10px;
        }

        /* Section Breaks */
        .form-section-heading {
            font-family: 'Outfit', sans-serif !important;
            font-weight: 700;
            font-size: 1.4rem;
            color: #fff !important;
            border-bottom: 2px solid rgba(255, 255, 255, 0.05);
            padding-bottom: 1rem;
            margin-top: 3rem;
            margin-bottom: 2rem;
            position: relative;
        }
        
        .form-section-heading::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            width: 50px;
            height: 2px;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
        }

        /* Form Labels */
        .control-label {
            font-family: 'Outfit', sans-serif !important;
            font-weight: 500;
            color: var(--text-muted) !important;
            margin-bottom: 0.5rem;
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        /* Inputs & Textareas */
        .form-control, .input-with-feedback, select.form-control, textarea.form-control {
            background: rgba(0, 0, 0, 0.2) !important;
            border: 1px solid rgba(255, 255, 255, 0.08) !important;
            border-radius: 16px !important;
            padding: 16px 20px !important;
            font-size: 1.1rem !important;
            color: #fff !important;
            font-family: 'Outfit', sans-serif !important;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.2) !important;
        }
        
        .form-control::placeholder {
            color: rgba(255,255,255,0.2) !important;
        }

        .form-control:focus, select.form-control:focus, textarea.form-control:focus {
            background: rgba(0, 0, 0, 0.4) !important;
            border-color: var(--primary) !important;
            box-shadow: 
                0 0 0 4px rgba(99, 102, 241, 0.1),
                inset 0 2px 4px rgba(0,0,0,0.2) !important;
            transform: translateY(-2px);
            outline: none !important;
        }
        
        /* The Submit Button - Absolute Masterpiece */
        .btn-primary {
            background: linear-gradient(135deg, var(--primary), var(--secondary), var(--accent)) !important;
            background-size: 200% auto !important;
            color: white !important;
            border: none !important;
            border-radius: 50px !important;
            padding: 18px 48px !important;
            font-family: 'Outfit', sans-serif !important;
            font-weight: 800 !important;
            font-size: 1.2rem !important;
            text-transform: uppercase;
            letter-spacing: 2px;
            box-shadow: 
                0 10px 20px -5px var(--primary-glow),
                0 20px 40px -10px var(--secondary-glow) !important;
            transition: all 0.5s ease !important;
            display: block;
            margin: 3rem auto 0 auto !important;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            z-index: 1;
        }

        .btn-primary::before {
            content: "";
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(135deg, var(--accent), var(--primary), var(--secondary));
            background-size: 200% auto;
            z-index: -1;
            transition: opacity 0.5s ease;
            opacity: 0;
        }

        .btn-primary:hover {
            transform: translateY(-5px) scale(1.02) !important;
            box-shadow: 
                0 15px 25px -5px var(--primary-glow),
                0 30px 60px -10px var(--secondary-glow) !important;
            background-position: right center !important;
        }
        
        .btn-primary:hover::before {
            opacity: 1;
        }

        .btn-primary:active {
            transform: translateY(2px) scale(0.98) !important;
        }

        /* Fix Frappe's default web footer/header for this specific page */
        .web-footer, .navbar {
            backdrop-filter: blur(10px);
            background: rgba(3, 7, 18, 0.5) !important;
            border-color: rgba(255,255,255,0.05) !important;
        }
        
        /* Make link fields look good */
        .awesomplete > ul {
            background: rgba(30, 41, 59, 0.95) !important;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.1) !important;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.5);
            padding: 8px;
        }
        
        .awesomplete > ul > li {
            color: #fff !important;
            border-radius: 8px;
            padding: 10px 15px;
            transition: background 0.2s;
        }
        
        .awesomplete > ul > li:hover, .awesomplete > ul > li[aria-selected="true"] {
            background: var(--primary) !important;
            color: #fff !important;
        }
    `;
    document.head.appendChild(style);

    // Auto-fill logic for the vehicle field with pulse animation
    const urlParams = new URLSearchParams(window.location.search);
    const vehicleName = urlParams.get('vehicle');
    
    if (vehicleName) {
        setTimeout(() => {
            if (frappe.web_form && frappe.web_form.fields_dict && frappe.web_form.fields_dict.vehicle) {
                frappe.web_form.set_value('vehicle', vehicleName);
                
                // Add a cool pulse animation to the pre-filled field
                const vehicleInput = frappe.web_form.fields_dict.vehicle.$input;
                if(vehicleInput) {
                    vehicleInput.css({
                        'box-shadow': '0 0 0 4px rgba(99, 102, 241, 0.3), inset 0 2px 4px rgba(0,0,0,0.2)',
                        'border-color': '#6366f1'
                    });
                    setTimeout(() => {
                        vehicleInput.css({'box-shadow': '', 'border-color': ''});
                    }, 2000);
                }
            }
        }, 800);
    }
});