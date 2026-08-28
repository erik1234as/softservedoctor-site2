// 805 ZeroDown Soft Serve — Interactive Logic

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
        const toggle = document.getElementById('mobileToggle');
            const nav = document.getElementById('navMenu');
                if (toggle && nav) {
                        toggle.addEventListener('click', () => {
                                    nav.classList.toggle('open');
                                            });
                                                    document.querySelectorAll('.nav-link').forEach(link => {
                                                                link.addEventListener('click', () => nav.classList.remove('open'));
                                                                        });
                                                                            }

                                                                                // 2. FAQ Accordion
                                                                                    document.querySelectorAll('.faq-question').forEach(btn => {
                                                                                            btn.addEventListener('click', () => {
                                                                                                        const item = btn.parentElement;
                                                                                                                    item.classList.toggle('open');
                                                                                                                            });
                                                                                                                                });

                                                                                                                                    // 3. Calculator Init
                                                                                                                                        updateCalculator();
                                                                                                                                        });

                                                                                                                                        // Interactive Calculator Logic
                                                                                                                                        function updateCalculator() {
                                                                                                                                            const machines = parseInt(document.getElementById('calcMachines').value, 10);
                                                                                                                                                const planTimes = parseInt(document.getElementById('calcPlan').value, 10);
                                                                                                                                                    document.getElementById('calcMachineVal').innerText = machines;

                                                                                                                                                        // Factory Distributor model: $200 travel + $220/hr labor (2 hrs) + emergency breakdown risk
                                                                                                                                                            const distAnnual = machines * ((200 + 440) * (planTimes / 2) + 600);

                                                                                                                                                                // 805 ZeroDown Model: $149 PM labor + $48 parts kit + $0 travel
                                                                                                                                                                    const ourAnnual = machines * (149 + 48) * (planTimes === 12 ? 6 : planTimes);

                                                                                                                                                                        const savings = Math.max(0, distAnnual - ourAnnual);

                                                                                                                                                                            document.getElementById('calcDistCost').innerText = '$' + distAnnual.toLocaleString();
                                                                                                                                                                                document.getElementById('calcOurCost').innerText = '$' + ourAnnual.toLocaleString();
                                                                                                                                                                                    document.getElementById('calcSavings').innerText = '$' + savings.toLocaleString() + ' / year';
                                                                                                                                                                                    }

                                                                                                                                                                                    // Lead Form Submit
                                                                                                                                                                                    function handleFormSubmit(e) {
                                                                                                                                                                                        e.preventDefault();
                                                                                                                                                                                            const lead = {
                                                                                                                                                                                                    businessName: document.getElementById('businessName').value,
                                                                                                                                                                                                            contactInfo: document.getElementById('contactInfo').value,
                                                                                                                                                                                                                    city: document.getElementById('locationCity').value,
                                                                                                                                                                                                                            machine: document.getElementById('machineModel').value,
                                                                                                                                                                                                                                    issue: document.getElementById('serviceIssue').value,
                                                                                                                                                                                                                                            timestamp: new Date().toISOString()
                                                                                                                                                                                                                                                };

                                                                                                                                                                                                                                                    // Store in localStorage
                                                                                                                                                                                                                                                        const leads = JSON.parse(localStorage.getItem('805_leads_inbox') || '[]');
                                                                                                                                                                                                                                                            leads.push(lead);
                                                                                                                                                                                                                                                                localStorage.setItem('805_leads_inbox', JSON.stringify(leads));

                                                                                                                                                                                                                                                                    // Show modal
                                                                                                                                                                                                                                                                        document.getElementById('successModal').classList.add('active');
                                                                                                                                                                                                                                                                            document.getElementById('leadCaptureForm').reset();
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            function closeModal() {
                                                                                                                                                                                                                                                                                document.getElementById('successModal').classList.remove('active');
                                                                                                                                                                                                                                                                                }