// BreedIQ index page — source. Compiled to /index.bundle.js by
// `npm run compile` (esbuild, classic JSX transform against global React).
// Edit this file, not the bundle.

        const { useState, useEffect, useRef } = React;

        /* ── Animated Demo Component ── */
        function AnimatedDemo() {
            const [active, setActive] = useState(0);
            const [fading, setFading] = useState(false);
            const timerRef = useRef(null);
            const screens = ['Overview', 'Calendar', 'Litters', 'Guardians'];

            const prefersReducedMotion = typeof window !== 'undefined'
                && typeof window.matchMedia === 'function'
                && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            const resetTimer = () => {
                if (timerRef.current) clearInterval(timerRef.current);
                // Don't cycle the panel on people who asked for less motion —
                // the tabs and dots still let them drive it manually.
                if (prefersReducedMotion) return;
                timerRef.current = setInterval(() => {
                    setFading(true);
                    setTimeout(() => { setActive(p => (p + 1) % 4); setFading(false); }, 400);
                }, 5000);
            };

            useEffect(() => { resetTimer(); return () => clearInterval(timerRef.current); }, []);

            const goTo = (i) => {
                setFading(true);
                setTimeout(() => { setActive(i); setFading(false); }, 400);
                resetTimer();
            };

            const s = {card:'background:#1e293b;border:1px solid #334155;border-radius:10px;padding:10px;',label:'font-size:9px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:500;',val:'font-size:20px;font-weight:800;color:#f1f5f9;line-height:1;margin-bottom:2px;'};

            /* Screen 0: Dashboard Overview */
            const ScreenOverview = () => (
                <div>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'12px'}}>
                        <div style={{fontSize:'13px',fontWeight:700,color:'#e2e8f0'}}>Program Overview</div>
                        <div style={{fontSize:'9px',padding:'3px 8px',borderRadius:'10px',fontWeight:600,background:'rgba(16,185,129,0.15)',color:'#34d399'}}>Live</div>
                    </div>
                    <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'6px',marginBottom:'12px'}}>
                        {[{v:'9',l:'Active Dogs',c:'#3b82f6'},{v:'1',l:'Pregnant',c:'#a855f7'},{v:'2',l:'Heats Due',c:'#ef4444'},{v:'6',l:'Guardians',c:'#10b981'}].map((s,i)=>(
                            <div key={i} style={{background:'#1e293b',border:'1px solid #334155',borderRadius:'10px',padding:'8px',textAlign:'center'}}>
                                <div style={{width:'24px',height:'24px',borderRadius:'6px',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 4px',background:s.c+'25'}}>
                                    <div style={{width:'8px',height:'8px',borderRadius:'50%',background:s.c}}></div>
                                </div>
                                <div style={{fontSize:'18px',fontWeight:800,color:'#f1f5f9',lineHeight:1,marginBottom:'2px'}}>{s.v}</div>
                                <div style={{fontSize:'8px',color:'#94a3b8',textTransform:'uppercase',letterSpacing:'0.4px',fontWeight:500}}>{s.l}</div>
                            </div>
                        ))}
                    </div>
                    <div style={{background:'#1e293b',border:'1px solid #334155',borderRadius:'10px',padding:'10px',marginBottom:'10px'}}>
                        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'6px'}}>
                            <div style={{fontSize:'11px',fontWeight:600,color:'#e2e8f0'}}>Gigi <span style={{color:'#94a3b8',fontWeight:400}}>× Cooper</span></div>
                            <div style={{fontSize:'8px',padding:'2px 8px',borderRadius:'10px',fontWeight:600,background:'rgba(168,85,247,0.15)',color:'#c084fc'}}>Pregnant</div>
                        </div>
                        <div style={{height:'5px',background:'#334155',borderRadius:'3px',overflow:'hidden',marginBottom:'4px'}}>
                            <div className="progress-animate" style={{'--target-width':'28%',height:'100%',borderRadius:'3px',background:'linear-gradient(90deg,#8b5cf6,#c084fc)'}}></div>
                        </div>
                        <div style={{display:'flex',justifyContent:'space-between'}}>
                            <span style={{fontSize:'8px',color:'#94a3b8'}}>Day <strong style={{color:'#c084fc'}}>17</strong> of 61</span>
                            <span style={{fontSize:'8px',color:'#94a3b8'}}>Due <strong style={{color:'#c084fc'}}>May 21</strong></span>
                        </div>
                    </div>
                    <div style={{display:'flex',gap:'6px'}}>
                        <div style={{flex:1,display:'flex',alignItems:'center',gap:'5px',background:'#1e293b',border:'1px solid #334155',borderRadius:'8px',padding:'7px 8px',fontSize:'9px',color:'#94a3b8'}}>
                            <div style={{width:'6px',height:'6px',borderRadius:'50%',background:'#eab308',flexShrink:0}}></div>
                            <span><strong style={{color:'#e2e8f0'}}>Gigi</strong> ultrasound 11d</span>
                        </div>
                        <div style={{flex:1,display:'flex',alignItems:'center',gap:'5px',background:'#1e293b',border:'1px solid #334155',borderRadius:'8px',padding:'7px 8px',fontSize:'9px',color:'#94a3b8'}}>
                            <div className="heat-pulse" style={{width:'6px',height:'6px',borderRadius:'50%',background:'#ef4444',flexShrink:0}}></div>
                            <span><strong style={{color:'#e2e8f0'}}>Stormi</strong> heat imminent</span>
                        </div>
                    </div>
                </div>
            );

            /* Screen 1: Calendar View */
            const ScreenCalendar = () => {
                const days = ['S','M','T','W','T','F','S'];
                const apr = [null,null,null,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,null,null];
                const events = {3:{c:'#ef4444',t:'Heat due'},7:{c:'#3b82f6',t:'Breed'},14:{c:'#a855f7',t:'Ultrasound'},21:{c:'#c084fc',t:'Due date'},25:{c:'#10b981',t:'Vet check'},28:{c:'#eab308',t:'Go home'}};
                return (
                    <div>
                        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'10px'}}>
                            <div style={{fontSize:'13px',fontWeight:700,color:'#e2e8f0'}}>Breeding Calendar</div>
                            <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
                                <span style={{fontSize:'11px',fontWeight:600,color:'#94a3b8'}}>April 2026</span>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                            </div>
                        </div>
                        <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:'2px',marginBottom:'6px'}}>
                            {days.map((d,i)=><div key={i} style={{textAlign:'center',fontSize:'8px',color:'#94a3b8',fontWeight:600,padding:'2px 0'}}>{d}</div>)}
                        </div>
                        <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:'2px',marginBottom:'10px'}}>
                            {apr.map((d,i)=>(
                                <div key={i} style={{textAlign:'center',padding:'4px 0',borderRadius:'4px',fontSize:'9px',color: d===16?'#0f172a': d?'#94a3b8':'transparent',fontWeight: d===16?700:400,background: d===16?'linear-gradient(135deg,#3b82f6,#10b981)':'transparent',position:'relative',minHeight:'22px'}}>
                                    {d || ''}
                                    {d && events[d] && <div style={{width:'5px',height:'5px',borderRadius:'50%',background:events[d].c,position:'absolute',bottom:'1px',left:'50%',transform:'translateX(-50%)'}}></div>}
                                </div>
                            ))}
                        </div>
                        <div style={{fontSize:'9px',fontWeight:700,color:'#e2e8f0',marginBottom:'6px',textTransform:'uppercase',letterSpacing:'0.5px'}}>Upcoming</div>
                        {[{d:'Apr 21',n:'Gigi',e:'Due date',c:'#c084fc'},{d:'Apr 25',n:'Bella',e:'Vet check',c:'#10b981'},{d:'Apr 28',n:'Daisy L3',e:'Go home day',c:'#eab308'}].map((ev,i)=>(
                            <div key={i} style={{display:'flex',alignItems:'center',gap:'8px',padding:'5px 8px',background:'#1e293b',border:'1px solid #334155',borderRadius:'6px',marginBottom:'4px',fontSize:'9px'}}>
                                <div style={{width:'3px',height:'20px',borderRadius:'2px',background:ev.c,flexShrink:0}}></div>
                                <div style={{color:'#94a3b8',width:'40px',flexShrink:0}}>{ev.d}</div>
                                <div style={{color:'#e2e8f0',fontWeight:600,flex:1}}>{ev.n}</div>
                                <div style={{color:ev.c,fontWeight:500}}>{ev.e}</div>
                            </div>
                        ))}
                    </div>
                );
            };

            /* Screen 2: Litter Management */
            const ScreenLitters = () => {
                const milestones = [
                    {label:'Bred',date:'Mar 21',done:true,c:'#3b82f6'},
                    {label:'Ultrasound',date:'Apr 11',done:true,c:'#a855f7'},
                    {label:'X-Ray',date:'May 7',done:false,c:'#94a3b8'},
                    {label:'Whelp',date:'May 21',done:false,c:'#94a3b8'},
                    {label:'Go Home',date:'Jul 16',done:false,c:'#94a3b8'}
                ];
                return (
                    <div>
                        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'10px'}}>
                            <div style={{fontSize:'13px',fontWeight:700,color:'#e2e8f0'}}>Litter Pipeline</div>
                            <div style={{fontSize:'9px',padding:'3px 8px',borderRadius:'10px',fontWeight:600,background:'rgba(168,85,247,0.15)',color:'#c084fc'}}>1 Active</div>
                        </div>
                        <div style={{background:'#1e293b',border:'1px solid #334155',borderRadius:'10px',padding:'12px',marginBottom:'10px'}}>
                            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'10px'}}>
                                <div><span style={{fontSize:'12px',fontWeight:700,color:'#e2e8f0'}}>Gigi</span><span style={{fontSize:'11px',color:'#94a3b8'}}> × Cooper</span></div>
                                <div style={{fontSize:'9px',padding:'2px 8px',borderRadius:'10px',background:'rgba(168,85,247,0.15)',color:'#c084fc',fontWeight:600}}>Day 17 / 61</div>
                            </div>
                            <div style={{position:'relative',paddingLeft:'16px'}}>
                                {milestones.map((m,i)=>(
                                    <div key={i} style={{display:'flex',alignItems:'flex-start',gap:'10px',marginBottom: i<milestones.length-1?'10px':'0',position:'relative'}}>
                                        <div style={{position:'absolute',left:'-13px',top:'3px',width:'10px',height:'10px',borderRadius:'50%',background: m.done?m.c:'#334155',border: m.done?'none':'2px solid #475569',zIndex:1}}></div>
                                        {i<milestones.length-1 && <div style={{position:'absolute',left:'-9px',top:'13px',width:'2px',height:'18px',background: m.done?'#475569':'#1e293b'}}></div>}
                                        <div style={{flex:1}}>
                                            <div style={{fontSize:'10px',fontWeight:600,color: m.done?'#e2e8f0':'#94a3b8'}}>{m.label}</div>
                                            <div style={{fontSize:'8px',color:'#94a3b8'}}>{m.date}</div>
                                        </div>
                                        {m.done && <div style={{fontSize:'8px',padding:'1px 6px',borderRadius:'8px',background:'rgba(16,185,129,0.15)',color:'#34d399',fontWeight:600}}>Done</div>}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'6px'}}>
                            {[{v:'TBD',l:'Puppies',c:'#c084fc'},{v:'5',l:'Milestones',c:'#3b82f6'},{v:'61',l:'Day due',c:'#10b981'}].map((s,i)=>(
                                <div key={i} style={{background:'#1e293b',border:'1px solid #334155',borderRadius:'8px',padding:'8px',textAlign:'center'}}>
                                    <div style={{fontSize:'14px',fontWeight:800,color:s.c,lineHeight:1,marginBottom:'2px'}}>{s.v}</div>
                                    <div style={{fontSize:'8px',color:'#94a3b8',textTransform:'uppercase',letterSpacing:'0.3px'}}>{s.l}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            };

            /* Screen 3: Multi-Breeder / Guardians */
            const ScreenCobreeders = () => (
                <div>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'10px'}}>
                        <div style={{fontSize:'13px',fontWeight:700,color:'#e2e8f0'}}>Guardian Network</div>
                        <div style={{fontSize:'9px',padding:'3px 8px',borderRadius:'10px',fontWeight:600,background:'rgba(16,185,129,0.15)',color:'#34d399'}}>6 Families</div>
                    </div>
                    {[
                        {name:'Johnson Family',loc:'Provo, UT',dog:'Bella',status:'Heat tracked',sc:'#ef4444',avatar:'J'},
                        {name:'Martinez Family',loc:'SLC, UT',dog:'Stormi',status:'Active',sc:'#10b981',avatar:'M'},
                        {name:'Williams Family',loc:'Orem, UT',dog:'Rosie',status:'Vet due',sc:'#eab308',avatar:'W'}
                    ].map((g,i)=>(
                        <div key={i} style={{display:'flex',alignItems:'center',gap:'10px',background:'#1e293b',border:'1px solid #334155',borderRadius:'10px',padding:'10px',marginBottom:'6px'}}>
                            <div style={{width:'32px',height:'32px',borderRadius:'8px',background:'linear-gradient(135deg,#2563eb,#10b981)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'13px',fontWeight:700,color:'white',flexShrink:0}}>{g.avatar}</div>
                            <div style={{flex:1,minWidth:0}}>
                                <div style={{fontSize:'11px',fontWeight:600,color:'#e2e8f0'}}>{g.name}</div>
                                <div style={{fontSize:'9px',color:'#94a3b8'}}>{g.loc} • {g.dog}</div>
                            </div>
                            <div style={{fontSize:'8px',padding:'2px 8px',borderRadius:'10px',fontWeight:600,background:g.sc+'20',color:g.sc,flexShrink:0}}>{g.status}</div>
                        </div>
                    ))}
                    <div style={{background:'#1e293b',border:'1px solid rgba(37,99,235,0.3)',borderRadius:'10px',padding:'10px',marginTop:'6px'}}>
                        <div style={{display:'flex',alignItems:'center',gap:'6px',marginBottom:'6px'}}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            <span style={{fontSize:'10px',fontWeight:600,color:'#93c5fd'}}>Placement History</span>
                        </div>
                        <div style={{fontSize:'9px',color:'#94a3b8',lineHeight:1.4}}>See which family holds each dog, how to reach them, and when you last checked in.</div>
                    </div>
                </div>
            );

            const renderScreen = [ScreenOverview, ScreenCalendar, ScreenLitters, ScreenCobreeders];
            const ActiveScreen = renderScreen[active];

            /* ── Mobile Phone Demo (below lg) ── */
            const MobileDemo = () => (
                <div className="flex lg:hidden justify-center relative mt-2">
                    {/* Phone frame */}
                    <div style={{position:'relative',width:'280px',maxWidth:'100%'}}>
                        {/* Glow */}
                        <div style={{position:'absolute',inset:'-15px',background:'radial-gradient(ellipse at 50% 50%, rgba(37,99,235,0.12) 0%, transparent 60%), radial-gradient(ellipse at 50% 50%, rgba(16,185,129,0.08) 0%, transparent 60%)',filter:'blur(30px)',borderRadius:'24px',zIndex:0}}></div>
                        <div style={{position:'relative',zIndex:1,background:'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',border:'2px solid #334155',borderRadius:'28px',overflow:'hidden',boxShadow:'0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(148,163,184,0.1)',padding:'0'}}>
                            {/* Phone notch / status bar */}
                            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'8px 20px 4px',background:'#0f172a'}}>
                                <span style={{fontSize:'9px',fontWeight:600,color:'#94a3b8'}}>9:41</span>
                                <div style={{width:'60px',height:'20px',background:'#1e293b',borderRadius:'12px',margin:'0 auto',position:'absolute',left:'50%',transform:'translateX(-50%)',top:'4px'}}></div>
                                <div style={{display:'flex',gap:'4px',alignItems:'center'}}>
                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="#94a3b8"><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/></svg>
                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="#94a3b8"><rect x="2" y="6" width="18" height="12" rx="2" strokeWidth="0"/><rect x="20" y="9" width="2" height="6" rx="1" fill="#94a3b8"/></svg>
                                </div>
                            </div>
                            {/* App header */}
                            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'8px 16px 6px'}}>
                                <div style={{fontSize:'13px',fontWeight:700,background:'linear-gradient(135deg, #3b82f6, #10b981)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>BreedIQ</div>
                                <div style={{width:'24px',height:'24px',borderRadius:'6px',background:'linear-gradient(135deg,#2563eb,#10b981)',display:'flex',alignItems:'center',justifyContent:'center'}}>
                                    <span style={{fontSize:'10px',fontWeight:700,color:'white'}}>S</span>
                                </div>
                            </div>
                            {/* Tab bar */}
                            <div style={{display:'flex',gap:'2px',padding:'0 12px 8px',overflowX:'auto'}}>
                                {screens.map((name,i)=>(
                                    <button key={i} onClick={()=>goTo(i)} style={{padding:'4px 10px',borderRadius:'8px',fontSize:'9px',fontWeight:600,color: active===i?'white':'#94a3b8',cursor:'pointer',border:'none',background: active===i?'linear-gradient(135deg,#2563eb,#10b981)':'transparent',whiteSpace:'nowrap',flexShrink:0}}>{name}</button>
                                ))}
                            </div>
                            {/* Screen content */}
                            <div style={{padding:'0 14px 16px',minHeight:'280px',position:'relative'}}>
                                <div style={{opacity: fading?0:1,transform: fading?'translateY(6px)':'translateY(0)',transition:'opacity 0.4s ease, transform 0.4s ease'}}>
                                    <ActiveScreen />
                                </div>
                            </div>
                            {/* Bottom nav bar (phone-style) */}
                            <div style={{display:'flex',justifyContent:'space-around',padding:'8px 16px 12px',borderTop:'1px solid #334155',background:'#0f172a'}}>
                                {[{icon:'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',l:'Home',a:true},{icon:'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',l:'Calendar'},{icon:'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',l:'Dogs'},{icon:'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',l:'Settings'}].map((tab,i)=>(
                                    <div key={i} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'2px',cursor:'pointer'}}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={tab.a?'#10b981':'#475569'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={tab.icon}/></svg>
                                        <span style={{fontSize:'8px',color: tab.a?'#10b981':'#475569',fontWeight:500}}>{tab.l}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Progress dots */}
                        <div style={{display:'flex',justifyContent:'center',gap:'6px',marginTop:'12px'}}>
                            {screens.map((_,i)=>(
                                <button key={i} onClick={()=>goTo(i)} aria-label={`Show ${screens[i]} screen`} aria-pressed={active===i} style={{width: active===i?'20px':'6px',height:'6px',borderRadius:'3px',background: active===i?'linear-gradient(135deg,#2563eb,#10b981)':'#475569',border:'none',cursor:'pointer',transition:'all 0.3s ease'}}></button>
                            ))}
                        </div>
                    </div>
                </div>
            );

            return (
                <>
                <MobileDemo />
                <div className="hidden lg:block" style={{position:'relative'}}>
                    {/* Glow */}
                    <div style={{position:'absolute',inset:'-20px',background:'radial-gradient(ellipse at 30% 50%, rgba(37,99,235,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(16,185,129,0.12) 0%, transparent 60%)',filter:'blur(40px)',borderRadius:'24px',zIndex:0}}></div>
                    <div style={{position:'relative',zIndex:1,background:'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',border:'1px solid #334155',borderRadius:'16px',overflow:'hidden',boxShadow:'0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(148,163,184,0.1)'}}>
                        {/* Title bar */}
                        <div style={{display:'flex',alignItems:'center',gap:'8px',padding:'12px 16px',background:'#1e293b',borderBottom:'1px solid #334155'}}>
                            <div style={{width:'10px',height:'10px',borderRadius:'50%',background:'#ef4444'}}></div>
                            <div style={{width:'10px',height:'10px',borderRadius:'50%',background:'#eab308'}}></div>
                            <div style={{width:'10px',height:'10px',borderRadius:'50%',background:'#22c55e'}}></div>
                            <div style={{flex:1,textAlign:'center',color:'#94a3b8',fontSize:'11px',fontWeight:500,letterSpacing:'0.5px'}}>breediq.ai/dashboard</div>
                            <div style={{width:'38px'}}></div>
                        </div>
                        {/* Nav inside mockup */}
                        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 16px 0'}}>
                            <div style={{fontSize:'14px',fontWeight:700,background:'linear-gradient(135deg, #3b82f6, #10b981)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>BreedIQ</div>
                            <div style={{display:'flex',gap:'3px'}}>
                                {screens.map((name,i)=>(
                                    <button key={i} onClick={()=>goTo(i)} aria-pressed={active===i} className={`demo-tab ${active===i?'demo-tab-active':''}`} style={{padding:'3px 10px',borderRadius:'6px',fontSize:'9px',fontWeight:600,color: active===i?'white':'#94a3b8',cursor:'pointer',border:'none',background: active===i?'linear-gradient(135deg,#2563eb,#10b981)':'transparent'}}>{name}</button>
                                ))}
                            </div>
                        </div>
                        {/* Screen content */}
                        <div style={{padding:'12px 16px 16px',minHeight:'260px',position:'relative'}}>
                            <div style={{opacity: fading?0:1,transform: fading?'translateY(8px)':'translateY(0)',transition:'opacity 0.4s ease, transform 0.4s ease'}}>
                                <ActiveScreen />
                            </div>
                        </div>
                    </div>
                    {/* Progress dots */}
                    <div style={{display:'flex',justifyContent:'center',gap:'6px',marginTop:'12px'}}>
                        {screens.map((_,i)=>(
                            <button key={i} onClick={()=>goTo(i)} aria-label={`Show ${screens[i]} screen`} aria-pressed={active===i} style={{width: active===i?'20px':'6px',height:'6px',borderRadius:'3px',background: active===i?'linear-gradient(135deg,#2563eb,#10b981)':'#475569',border:'none',cursor:'pointer',transition:'all 0.3s ease'}}></button>
                        ))}
                    </div>
                </div>
                </>
            );
        }

        function BreedIQLanding() {
            const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
            const [billingAnnual, setBillingAnnual] = useState(false);
            const [expandedFAQ, setExpandedFAQ] = useState(null);
            const [ctaEmail, setCtaEmail] = useState('');

            const toggleFAQ = (id) => {
                setExpandedFAQ(expandedFAQ === id ? null : id);
            };

            return (
                <div className="min-h-screen bg-slate-950">
                    <a href="#main" className="skip-link">Skip to content</a>

                    {/* Navigation */}
                    <nav className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-slate-800">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="url(#navGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><defs><linearGradient id="navGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#2563eb"/><stop offset="100%" stopColor="#10b981"/></linearGradient></defs><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><circle cx="9" cy="9" r="1" fill="url(#navGrad)" stroke="none"/><circle cx="15" cy="9" r="1" fill="url(#navGrad)" stroke="none"/></svg>
                                <span className="text-xl font-bold gradient-text-blue-emerald">BreedIQ</span>
                            </div>

                            {/* Desktop Menu */}
                            <div className="hidden md:flex items-center gap-8">
                                <a href="#features" className="nav-link text-slate-300">Features</a>
                                <a href="#pricing" className="nav-link text-slate-300">Pricing</a>
                                <a href="#faq" className="nav-link text-slate-300">FAQ</a>
                            </div>

                            {/* Desktop Buttons */}
                            <div className="hidden md:flex items-center gap-4">
                                <a href="/login" className="text-slate-300 hover:text-white transition">Sign In</a>
                                <a href="/signup" className="gradient-blue-emerald text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition">
                                    Get Started Free
                                </a>
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                className="md:hidden text-white"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                                aria-expanded={mobileMenuOpen}
                            >
                                <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>

                        {/* Mobile Menu */}
                        {mobileMenuOpen && (
                            <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 space-y-4">
                                <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white">Features</a>
                                <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white">Pricing</a>
                                <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white">FAQ</a>
                                <div className="pt-4 space-y-2 border-t border-slate-800">
                                    <a href="/login" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white">Sign In</a>
                                    <a href="/signup" onClick={() => setMobileMenuOpen(false)} className="block gradient-blue-emerald text-white px-4 py-2 rounded-lg font-medium text-center">
                                        Get Started Free
                                    </a>
                                </div>
                            </div>
                        )}
                    </nav>

                    <main id="main">
                    {/* Hero Section */}
                    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-8">
                                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                                    Stop juggling spreadsheets. Start breeding smarter.
                                </h1>
                                <p className="text-xl text-slate-300 leading-relaxed">
                                    BreedIQ uses AI to organize your entire breeding program &mdash; dams, studs, litters, guardians, and calendars &mdash; in minutes, not months.
                                </p>

                                {/* CTAs */}
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a href="/signup" className="gradient-blue-emerald text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition text-center">
                                        Start Free
                                    </a>
                                    <a href="#demo" className="border-2 border-emerald-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-500/10 transition text-center">
                                        See it in action
                                    </a>
                                </div>

                                {/* Trust Badges */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-800">
                                    <div className="flex items-center gap-3">
                                        <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                                        <span className="text-sm text-slate-300">Free to start</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                                        <span className="text-sm text-slate-300">No credit card required</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                                        <span className="text-sm text-slate-300">Paste or upload to set up</span>
                                    </div>
                                </div>
                            </div>

                            {/* Animated Dashboard Demo — id is the "Watch Demo" CTA target. */}
                            <div id="demo">
                                <AnimatedDemo />
                            </div>
                        </div>
                    </section>

                    {/* Social Proof Bar
                        A logo wall needs a wall of logos. With one real breeder it
                        read as three empty "Soon" circles beside a single customer,
                        so this is a credited proof card plus an explicit invitation
                        instead — same honesty, deliberate composition. */}
                    <section className="bg-slate-900/50 border-y border-slate-800 py-12">
                        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                            <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 mb-8">
                                Built by a working breeder
                            </p>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 rounded-xl p-5">
                                    <img
                                        src="https://img1.wsimg.com/isteam/ip/483ef3c6-7986-44d1-992f-2c08d17f6202/001frostedlogo.png"
                                        alt=""
                                        width="56" height="56" loading="lazy" decoding="async"
                                        className="h-14 w-14 rounded-full object-cover bg-slate-800 flex-shrink-0"
                                        onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                                    />
                                    <div>
                                        <p className="font-semibold text-slate-100">Frosted Goldendoodles</p>
                                        <p className="text-sm text-slate-400">Built by the breeders behind this kennel</p>
                                    </div>
                                </div>
                                <a
                                    href="/signup"
                                    className="flex items-center gap-4 bg-slate-900/40 border border-dashed border-slate-700 rounded-xl p-5 hover:border-emerald-500/60 transition"
                                >
                                    <span className="h-14 w-14 rounded-full border-2 border-dashed border-slate-700 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                                        <svg className="w-5 h-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                    </span>
                                    <div>
                                        <p className="font-semibold text-slate-200">Your kennel here</p>
                                        <p className="text-sm text-slate-400">Start free &mdash; no credit card</p>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* AI Onboarding Showcase */}
                    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Upload your mess. We'll organize it.</h2>
                            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                                Skip typing in every dog one by one. BreedIQ's AI reads your notes, spreadsheets, and screenshots &mdash; and builds your program in minutes.
                            </p>
                        </div>

                        {/* Input Types Cards */}
                        <div className="grid md:grid-cols-4 gap-6 mb-12">
                            {[
                                { icon: 'notes', title: 'Apple Notes', desc: 'Paste your notes and we extract the data' },
                                { icon: 'spreadsheet', title: 'Spreadsheets', desc: 'Excel (.xlsx) or CSV. Export Google Sheets as either' },
                                { icon: 'camera', title: 'Screenshots', desc: 'Photos of pedigrees and records' },
                                { icon: 'file', title: 'PDFs', desc: 'Scanned documents and pedigree charts' }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-slate-900 border border-slate-800 rounded-lg p-6 text-center hover:border-emerald-500/50 transition">
                                    <div className="flex justify-center mb-4">
                                        {item.icon === 'notes' && <svg className="w-10 h-10 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>}
                                        {item.icon === 'spreadsheet' && <svg className="w-10 h-10 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>}
                                        {item.icon === 'camera' && <svg className="w-10 h-10 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>}
                                        {item.icon === 'file' && <svg className="w-10 h-10 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>}
                                    </div>
                                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                                    <p className="text-slate-400 text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Stat Callout */}
                        <div className="bg-gradient-to-r from-blue-600/20 to-emerald-500/20 border border-emerald-500/30 rounded-lg p-8 text-center">
                            <p className="text-2xl font-bold flex items-center justify-center gap-2"><svg className="w-7 h-7 text-yellow-400" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> You review every record before anything is saved</p>
                        </div>
                    </section>

                    {/* Features Grid */}
                    <section id="features" className="bg-slate-900/30 border-y border-slate-800/60 py-20">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16">Everything you need to manage your program</h2>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { id: 'ai', title: 'AI Onboarding', desc: 'Upload photos, PDFs, spreadsheets, or pasted notes. AI pulls out the dogs, litters, and guardians for you to review.', color: '#3b82f6' },
                                { id: 'heat', title: 'Heat Cycle Intelligence', desc: 'Projects each dam\'s next heat from her own last heat date and cycle length.', color: '#ef4444' },
                                { id: 'calendar', title: 'Calendar Sync', desc: 'Subscribe once and due dates, heat windows, vet checkpoints, and go-home dates show up in Google, Apple, or Outlook calendar.', color: '#eab308' },
                                { id: 'guardian', title: 'Guardian Management', desc: 'Keep guardian families, the dogs they hold, contact details, and check-in schedules in one place.', color: '#10b981' },
                                { id: 'litter', title: 'Litter Pipeline', desc: 'Visual gestation progress, puppy counts, and go-home date tracking for every litter.', color: '#a855f7' },
                                { id: 'embark', title: 'Embark Records', desc: 'Keep each dog\'s Embark ID, profile link, COI, and genetic test results on their page.', color: '#06b6d4' },
                                { id: 'analytics', title: 'Ask BreedIQ', desc: 'Ask in plain English who is due, who is overdue for the vet, or tell it a litter was born and it updates the record.', color: '#f97316' },
                                { id: 'security', title: 'Security & Privacy', desc: 'Your records are encrypted in transit and at rest, and private to your account.', color: '#94a3b8' }
                            ].map((feature, idx) => (
                                <div key={idx} className="feature-card bg-slate-900 border border-slate-800 rounded-lg p-6">
                                    <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{background: feature.color + '20'}}>
                                        {feature.id === 'ai' && <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke={feature.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.58-3.25 3.93"/><path d="M12 2a4 4 0 0 0-4 4c0 1.95 1.4 3.58 3.25 3.93"/><path d="M12 18v4"/><path d="M8 22h8"/><path d="M7 12h10"/><path d="M7 16h10"/></svg>}
                                        {feature.id === 'heat' && <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke={feature.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>}
                                        {feature.id === 'calendar' && <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke={feature.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
                                        {feature.id === 'guardian' && <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke={feature.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
                                        {feature.id === 'litter' && <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke={feature.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>}
                                        {feature.id === 'embark' && <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke={feature.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>}
                                        {feature.id === 'analytics' && <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke={feature.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
                                        {feature.id === 'security' && <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke={feature.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>}
                                    </div>
                                    <h3 className="font-semibold text-lg mb-3">{feature.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                      </div>
                    </section>

                    {/* How It Works */}
                    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                        <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16">How BreedIQ works</h2>

                        <div className="grid md:grid-cols-3 gap-12">
                            {[
                                { num: '1', title: 'Upload Your Records', desc: 'Start with what you have: notes, spreadsheets, screenshots, or PDFs.', id: 'upload' },
                                { num: '2', title: 'AI Organizes Everything', desc: 'Our AI reads, understands, and organizes your data into a complete breeding program.', id: 'organize' },
                                { num: '3', title: 'Manage & Grow', desc: 'Use real dashboards, automated tracking, and insights to breed smarter from day one.', id: 'grow' }
                            ].map((step, idx) => (
                                <div key={idx} className="text-center">
                                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6" style={{background: idx === 0 ? 'rgba(59,130,246,0.15)' : idx === 1 ? 'rgba(168,85,247,0.15)' : 'rgba(16,185,129,0.15)'}}>
                                        {step.id === 'upload' && <svg className="w-8 h-8 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>}
                                        {step.id === 'organize' && <svg className="w-8 h-8 text-purple-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="14" y="2" width="8" height="8" rx="1"/><rect x="2" y="14" width="8" height="8" rx="1"/><rect x="14" y="14" width="8" height="8" rx="1"/></svg>}
                                        {step.id === 'grow' && <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>}
                                    </div>
                                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400 mb-3">Step {step.num}</div>
                                    <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                                    <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Testimonial */}
                    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                        <div className="bg-slate-900 border border-slate-800 rounded-lg p-12 text-center">
                            <blockquote className="text-2xl font-light mb-8 italic text-slate-100">
                                "I had years of breeding records scattered across Apple Notes, spreadsheets, and text threads. BreedIQ organized everything in minutes and now I can actually see my whole program at a glance."
                            </blockquote>
                            <p className="font-semibold text-lg">Spencer L.</p>
                            <p className="text-slate-400">Founder of BreedIQ and owner of Frosted Goldendoodles, Utah</p>
                        </div>
                    </section>

                    {/* Pricing Section */}
                    <section id="pricing" className="bg-slate-900/30 border-y border-slate-800/60 py-20">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4">Simple, transparent pricing</h2>
                        <p className="text-center text-slate-400 mb-12">Every account is free today. These are the planned prices, and nobody is charged until paid plans open.</p>

                        {/* Billing Toggle */}
                        <div className="flex justify-center items-center gap-4 mb-16">
                            <span className={billingAnnual ? 'text-slate-400' : 'text-white font-semibold'}>Monthly</span>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={billingAnnual}
                                aria-label="Show annual pricing"
                                onClick={() => setBillingAnnual(!billingAnnual)}
                                className={`relative inline-flex h-8 w-14 items-center rounded-full transition ${billingAnnual ? 'bg-emerald-500' : 'bg-slate-700'}`}
                            >
                                <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition ${billingAnnual ? 'translate-x-7' : 'translate-x-1'}`} />
                            </button>
                            <span className={billingAnnual ? 'text-white font-semibold' : 'text-slate-400'}>
                                Annual <span className="text-emerald-500">(Save 25%)</span>
                            </span>
                        </div>

                        {/* Pricing Cards */}
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    name: 'Starter',
                                    price: billingAnnual ? '$0' : '$0',
                                    period: '/month',
                                    popular: false,
                                    features: [
                                        'Up to 5 dogs',
                                        'Basic dam tracking',
                                        'Heat cycle calendar',
                                        'Email support'
                                    ],
                                    cta: 'Start Free'
                                },
                                {
                                    name: 'Pro',
                                    price: billingAnnual ? '$179' : '$19.99',
                                    period: billingAnnual ? '/year' : '/month',
                                    popular: true,
                                    features: [
                                        'Unlimited dogs',
                                        'AI onboarding',
                                        'Guardian family management',
                                        'Calendar sync',
                                        'Embark records',
                                        'Litter pipeline tracking',
                                        'Priority email support'
                                    ],
                                    cta: 'Start Free'
                                },
                                {
                                    name: 'Kennel',
                                    price: billingAnnual ? '$359' : '$39.99',
                                    period: billingAnnual ? '/year' : '/month',
                                    popular: false,
                                    features: [
                                        'Everything in Pro',
                                        'AI pairing advisor (planned)',
                                        'Buyer communications (planned)',
                                        'CRM & waitlist management (planned)',
                                        'Financial tracking (planned)',
                                        'Priority phone support (planned)'
                                    ],
                                    cta: 'Start Free'
                                }
                            ].map((plan, idx) => (
                                <div key={idx} className={`pricing-card bg-slate-900 rounded-lg p-8 border ${plan.popular ? 'popular border-2' : 'border-slate-800'} relative`}>
                                    {plan.popular && (
                                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-slate-950 px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                                            MOST POPULAR
                                        </div>
                                    )}
                                    <h3 className="text-2xl font-bold mb-4 pt-4">{plan.name}</h3>
                                    <div className="mb-6">
                                        <span className="text-5xl font-bold">{plan.price}</span>
                                        <span className="text-slate-400 ml-2">{plan.period}</span>
                                    </div>
                                    <a
                                        href="/signup"
                                        className={`w-full block text-center py-3 rounded-lg font-semibold mb-8 transition ${
                                            plan.popular
                                                ? 'gradient-blue-emerald text-white hover:shadow-xl'
                                                : 'border border-slate-700 text-white hover:border-emerald-500'
                                        }`}
                                    >
                                        {plan.cta}
                                    </a>
                                    <ul className="space-y-4">
                                        {plan.features.map((feature, fIdx) => (
                                            <li key={fIdx} className="flex items-start gap-3">
                                                <svg className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                                <span className="text-slate-300">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        <p className="text-center text-slate-400 mt-12">No credit card needed. Features marked “planned” are not built yet.</p>
                      </div>
                    </section>

                    {/* FAQ Section */}
                    <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                        <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16">Frequently asked questions</h2>

                        <div className="space-y-4">
                            {[
                                {
                                    id: 'q1',
                                    question: 'What types of files can I upload?',
                                    answer: 'Photos and screenshots, PDFs, Excel (.xlsx), CSV, and text files, up to 3 MB each. You can also paste notes straight in.'
                                },
                                {
                                    id: 'q2',
                                    question: 'How does the AI onboarding work?',
                                    answer: 'Upload or paste your records. Our AI extracts dog profiles, breeding history, and health data. You review and confirm everything before it\'s saved.'
                                },
                                {
                                    id: 'q3',
                                    question: 'Can I manage guardian homes?',
                                    answer: 'Yes. BreedIQ keeps each guardian family, the dogs they hold, contact details, and how often you check in, linked to the dog\'s own record.'
                                },
                                {
                                    id: 'q4',
                                    question: 'Is my data secure?',
                                    answer: 'Yes. Your records are encrypted at rest and in transit, and other breeders cannot see them.'
                                },
                                {
                                    id: 'q5',
                                    question: 'Can I cancel anytime?',
                                    answer: 'There is nothing to cancel right now: paid plans are not open yet and every account is free. When they open, there will be no lock-in contracts.'
                                },
                                {
                                    id: 'q6',
                                    question: 'Do you support species other than dogs?',
                                    answer: 'Dogs are our first focus, but the platform is built to expand. Contact us if you have other breeding interests.'
                                }
                            ].map((faq) => (
                                <div key={faq.id} className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
                                    <button
                                        onClick={() => toggleFAQ(faq.id)}
                                        aria-expanded={expandedFAQ === faq.id}
                                        aria-controls={`faq-panel-${faq.id}`}
                                        id={`faq-trigger-${faq.id}`}
                                        className="accordion-header w-full px-6 py-4 text-left font-semibold flex justify-between items-center hover:bg-slate-800/50 transition"
                                    >
                                        <span>{faq.question}</span>
                                        <svg aria-hidden="true" className={`w-5 h-5 text-slate-400 transition-transform ${expandedFAQ === faq.id ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                                    </button>
                                    {(
                                        <div
                                            hidden={expandedFAQ !== faq.id}
                                            id={`faq-panel-${faq.id}`}
                                            role="region"
                                            aria-labelledby={`faq-trigger-${faq.id}`}
                                            className="px-6 py-4 bg-slate-800/30 border-t border-slate-800 text-slate-300"
                                        >
                                            {faq.answer}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Final CTA */}
                    <section className="gradient-blue-emerald py-20">
                        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                            <h2 className="text-4xl font-bold text-white mb-8">Ready to breed smarter?</h2>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    const email = ctaEmail.trim();
                                    // Not in the URL: analytics records URLs.
                                    try { if (email) sessionStorage.setItem('signup_email', email); } catch (err) { /* private mode */ }
                                    window.location.href = '/signup';
                                }}
                                className="flex flex-col sm:flex-row gap-4 items-center justify-center"
                            >
                                <input
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    value={ctaEmail}
                                    onChange={(e) => setCtaEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    aria-label="Email address"
                                    className="px-6 py-3 rounded-lg w-full sm:w-auto text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-white"
                                />
                                <button
                                    type="submit"
                                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition whitespace-nowrap w-full sm:w-auto"
                                >
                                    Get Started Free
                                </button>
                            </form>
                            <p className="text-white/80 mt-6 text-sm">Free while we are getting started. No credit card.</p>
                        </div>
                    </section>

                    </main>

                    {/* Footer */}
                    <footer className="bg-slate-900 border-t border-slate-800 py-16">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="grid md:grid-cols-4 gap-8 mb-12">
                                <div>
                                    <div className="flex items-center gap-2 mb-4">
                                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="url(#footGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><defs><linearGradient id="footGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#2563eb"/><stop offset="100%" stopColor="#10b981"/></linearGradient></defs><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><circle cx="9" cy="9" r="1" fill="url(#footGrad)" stroke="none"/><circle cx="15" cy="9" r="1" fill="url(#footGrad)" stroke="none"/></svg>
                                        <span className="text-lg font-bold gradient-text-blue-emerald">BreedIQ</span>
                                    </div>
                                    <p className="text-slate-400 text-sm">AI-powered breeding program management for modern breeders.</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-4">Product</h3>
                                    <ul className="space-y-2 text-slate-400 text-sm">
                                        <li><a href="#features" className="hover:text-white transition">Features</a></li>
                                        <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
                                        <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
                                        <li><a href="/learn/dog-due-date-calculator" className="hover:text-white transition">Due date calculator</a></li>
                                        <li><a href="/learn" className="hover:text-white transition">Breeder guides</a></li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-4">Company</h3>
                                    <ul className="space-y-2 text-slate-400 text-sm">
                                        <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
                                        <li><a href="/privacy" className="hover:text-white transition">Privacy Policy</a></li>
                                        <li><a href="/terms" className="hover:text-white transition">Terms of Service</a></li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-4">Connect</h3>
                                    <p className="text-slate-400 text-sm">Questions or ideas? We read every message.</p>
                                    <a href="/contact" className="text-emerald-400 hover:text-emerald-300 transition text-sm mt-2 inline-block">Contact us</a>
                                </div>
                            </div>
                            <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-slate-400 text-sm">
                                <p>&copy; 2026 BreedIQ. All rights reserved.</p>
                                <p>Built for breeders, by breeders.</p>
                            </div>
                        </div>
                    </footer>
                </div>
            );
        }

        // The HTML already holds this page's prerendered markup (scripts/pages.mjs).
        ReactDOM.hydrateRoot(document.getElementById('root'), <BreedIQLanding />);
