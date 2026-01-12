import React, { useState, useEffect } from 'react';

const AIQuestAdventure = () => {
  const [stage, setStage] = useState(0);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [goldCollected, setGoldCollected] = useState(0);
  const [questStarted, setQuestStarted] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    if (questStarted) {
      const timer = setInterval(() => {
        setGoldCollected(prev => Math.min(prev + 127, 12847));
      }, 50);
      return () => clearInterval(timer);
    }
  }, [questStarted]);

  const investments = [
    { 
      icon: '⚔️', 
      name: 'Arcane Infrastructure', 
      cost: '2,500 GP',
      items: ['Crystal Compute Cores', 'Data Dragon Storage', 'Error Correction Runes'],
      description: 'The magical foundation powering your AI familiar',
      rarity: 'legendary'
    },
    { 
      icon: '🧙', 
      name: 'Guild Training', 
      cost: '1,800 GP',
      items: ['Wizard Staffing', 'Apprentice Programs', 'Oracle Oversight'],
      description: 'Your team of skilled practitioners',
      rarity: 'epic'
    },
    { 
      icon: '🏰', 
      name: 'Fortress Materials', 
      cost: '950 GP',
      items: ['Industry Artifacts', 'Physical Reagents', 'Enchanted Equipment'],
      description: 'Tangible assets for your operation',
      rarity: 'rare'
    },
    { 
      icon: '📜', 
      name: 'Sacred Responsibilities', 
      cost: '1,200 GP',
      items: ['Reputation Shield', 'Customer Trust Amulet', 'Legal Wards', 'Regulatory Blessing'],
      description: 'Protection against dark consequences',
      rarity: 'epic'
    },
  ];

  const rewards = [
    { 
      icon: '👑', 
      name: 'Kingdom Expansion', 
      reward: '+8,500 GP',
      items: ['Loyal Client Bonds', 'New Territory Conquests', 'Market Dominion'],
      description: 'Grow your realm beyond imagination',
      rarity: 'legendary'
    },
    { 
      icon: '💎', 
      name: 'Treasury Optimization', 
      reward: '+4,347 GP',
      items: ['Margin Multiplication', 'Efficiency Enchantments', 'Time Transmutation'],
      description: 'Transform saved hours into gold',
      rarity: 'legendary'
    },
  ];

  const rarityColors = {
    legendary: { bg: 'linear-gradient(135deg, #ff9800 0%, #ff5722 100%)', glow: '#ff9800', text: '#fff' },
    epic: { bg: 'linear-gradient(135deg, #9c27b0 0%, #673ab7 100%)', glow: '#9c27b0', text: '#fff' },
    rare: { bg: 'linear-gradient(135deg, #2196f3 0%, #1565c0 100%)', glow: '#2196f3', text: '#fff' },
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #0a0a12 0%, #1a1a2e 50%, #16213e 100%)',
      fontFamily: "'Cinzel', 'Times New Roman', serif",
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800&family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=MedievalSharp&display=swap" rel="stylesheet" />
      
      {/* Animated stars background */}
      {[...Array(50)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: Math.random() * 3 + 1 + 'px',
          height: Math.random() * 3 + 1 + 'px',
          background: '#fff',
          borderRadius: '50%',
          top: Math.random() * 100 + '%',
          left: Math.random() * 100 + '%',
          animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
          animationDelay: Math.random() * 2 + 's',
          opacity: 0.6,
        }} />
      ))}

      {/* Floating magical particles */}
      {[...Array(15)].map((_, i) => (
        <div key={`particle-${i}`} style={{
          position: 'absolute',
          width: '6px',
          height: '6px',
          background: `radial-gradient(circle, ${['#ffd700', '#ff6b6b', '#4ecdc4', '#a855f7'][i % 4]} 0%, transparent 70%)`,
          borderRadius: '50%',
          top: Math.random() * 100 + '%',
          left: Math.random() * 100 + '%',
          animation: `floatParticle ${Math.random() * 8 + 6}s ease-in-out infinite`,
          animationDelay: Math.random() * 4 + 's',
          filter: 'blur(1px)',
        }} />
      ))}

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        @keyframes floatParticle {
          0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.4; }
          25% { transform: translate(30px, -40px) rotate(90deg); opacity: 0.8; }
          50% { transform: translate(-20px, -80px) rotate(180deg); opacity: 0.4; }
          75% { transform: translate(40px, -40px) rotate(270deg); opacity: 0.8; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); filter: brightness(1); }
          50% { transform: scale(1.05); filter: brightness(1.2); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(255, 215, 0, 0.3); }
          50% { box-shadow: 0 0 40px rgba(255, 215, 0, 0.6), 0 0 60px rgba(255, 215, 0, 0.3); }
        }
        @keyframes scrollReveal {
          from { transform: scaleY(0) rotateX(90deg); opacity: 0; }
          to { transform: scaleY(1) rotateX(0deg); opacity: 1; }
        }
        @keyframes fireFlicker {
          0%, 100% { transform: scaleY(1) scaleX(1); }
          25% { transform: scaleY(1.1) scaleX(0.95); }
          50% { transform: scaleY(0.95) scaleX(1.05); }
          75% { transform: scaleY(1.05) scaleX(0.98); }
        }
        @keyframes coinSpin {
          from { transform: rotateY(0deg); }
          to { transform: rotateY(360deg); }
        }
        @keyframes textGlow {
          0%, 100% { text-shadow: 0 0 10px rgba(255,215,0,0.5); }
          50% { text-shadow: 0 0 20px rgba(255,215,0,0.8), 0 0 30px rgba(255,215,0,0.4); }
        }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        {/* Header with torch flames */}
        <div style={{ textAlign: 'center', marginBottom: '40px', position: 'relative' }}>
          {/* Torches */}
          <div style={{ position: 'absolute', left: '10%', top: '0' }}>
            <div style={{ fontSize: '40px', animation: 'fireFlicker 0.5s ease-in-out infinite' }}>🔥</div>
          </div>
          <div style={{ position: 'absolute', right: '10%', top: '0' }}>
            <div style={{ fontSize: '40px', animation: 'fireFlicker 0.5s ease-in-out infinite', animationDelay: '0.2s' }}>🔥</div>
          </div>

          <div style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, rgba(139, 69, 19, 0.8) 0%, rgba(101, 67, 33, 0.9) 100%)',
            border: '3px solid #d4af37',
            borderRadius: '8px',
            padding: '8px 30px',
            marginBottom: '20px',
            boxShadow: '0 0 30px rgba(212, 175, 55, 0.3)',
          }}>
            <span style={{ color: '#ffd700', fontSize: '14px', letterSpacing: '4px', fontWeight: '600' }}>
              ⚜️ THE QUEST FOR AI DOMINION ⚜️
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
            background: 'linear-gradient(180deg, #ffd700 0%, #ffaa00 50%, #ff8c00 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '0 0 15px 0',
            fontWeight: '800',
            animation: 'textGlow 2s ease-in-out infinite',
            letterSpacing: '2px',
          }}>
            The ROI Chronicles
          </h1>

          <p style={{
            fontFamily: "'Crimson Text', serif",
            color: '#b8c5d6',
            fontSize: '18px',
            fontStyle: 'italic',
            maxWidth: '700px',
            margin: '0 auto 25px',
            lineHeight: '1.6',
          }}>
            "You are the Chief Innovation Officer of the Kingdom of TechRealm. 
            An ancient prophecy speaks of a powerful AI artifact that could transform your realm forever..."
          </p>

          {/* Quest Progress Bar */}
          <div style={{
            background: 'rgba(0,0,0,0.5)',
            borderRadius: '30px',
            padding: '4px',
            maxWidth: '400px',
            margin: '0 auto',
            border: '2px solid #4a4a6a',
          }}>
            <div style={{
              background: 'linear-gradient(90deg, #4ade80 0%, #22c55e 50%, #16a34a 100%)',
              height: '24px',
              borderRadius: '26px',
              width: questStarted ? '100%' : '15%',
              transition: 'width 2s ease-out',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(74, 222, 128, 0.5)',
            }}>
              <span style={{ color: '#fff', fontSize: '12px', fontWeight: '700', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                {questStarted ? '✓ QUEST COMPLETE' : 'QUEST READY'}
              </span>
            </div>
          </div>
        </div>

        {/* Ancient Scroll - DCF Formula */}
        <div 
          onClick={() => setShowScroll(!showScroll)}
          style={{
            background: `linear-gradient(135deg, #d4a574 0%, #c4956a 30%, #b8860b 70%, #8b7355 100%)`,
            borderRadius: '12px',
            padding: '25px 35px',
            marginBottom: '35px',
            cursor: 'pointer',
            border: '4px solid #8b4513',
            boxShadow: '0 10px 40px rgba(0,0,0,0.5), inset 0 2px 10px rgba(255,255,255,0.2)',
            position: 'relative',
            transform: showScroll ? 'scale(1.02)' : 'scale(1)',
            transition: 'transform 0.3s ease',
          }}
        >
          {/* Scroll decorations */}
          <div style={{
            position: 'absolute',
            top: '-15px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#8b4513',
            padding: '5px 20px',
            borderRadius: '20px',
            border: '2px solid #d4af37',
          }}>
            <span style={{ color: '#ffd700', fontSize: '12px', fontWeight: '700' }}>📜 ANCIENT SCROLL OF VALUE 📜</span>
          </div>

          <div style={{
            textAlign: 'center',
            paddingTop: '15px',
          }}>
            <p style={{
              fontFamily: "'MedievalSharp', cursive",
              color: '#3d2914',
              fontSize: '14px',
              marginBottom: '15px',
              fontStyle: 'italic',
            }}>
              "The Sacred Formula of Discounted Cash Flows, passed down through generations of Treasury Wizards..."
            </p>

            <div style={{
              background: 'rgba(61,41,20,0.15)',
              borderRadius: '10px',
              padding: '20px',
              border: '2px dashed #8b4513',
            }}>
              <div style={{
                color: '#3d2914',
                fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              }}>
                <span style={{ color: '#8b0000', fontWeight: '800' }}>DCF</span>
                <span>=</span>
                <span>Σ</span>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ color: '#006400' }}>CF<sub>t</sub></span>
                  <div style={{ width: '80px', height: '2px', background: '#3d2914', margin: '3px 0' }} />
                  <span style={{ fontSize: '0.75em' }}>(1 + r)<sup>t</sup></span>
                </div>
              </div>
              
              {showScroll && (
                <div style={{
                  marginTop: '20px',
                  padding: '15px',
                  background: 'rgba(255,255,255,0.3)',
                  borderRadius: '8px',
                  animation: 'scrollReveal 0.4s ease-out',
                }}>
                  <p style={{ color: '#3d2914', margin: 0, fontSize: '14px', lineHeight: '1.6' }}>
                    <strong>CF</strong> = Cash Flow (Gold earned each season) &nbsp;•&nbsp; 
                    <strong>r</strong> = Discount Rate (Risk of the quest) &nbsp;•&nbsp; 
                    <strong>t</strong> = Time Period (Years into the future)
                  </p>
                </div>
              )}
            </div>
            
            <p style={{ color: '#5d4037', fontSize: '12px', marginTop: '12px', marginBottom: 0 }}>
              👆 Click to reveal the ancient wisdom
            </p>
          </div>
        </div>

        {/* Two Column Layout - Investments vs Rewards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '30px',
          marginBottom: '40px',
        }}>
          
          {/* Investment Column - "Prepare Your Party" */}
          <div style={{
            background: 'linear-gradient(180deg, rgba(139,0,0,0.2) 0%, rgba(80,0,0,0.3) 100%)',
            borderRadius: '20px',
            padding: '25px',
            border: '2px solid #8b0000',
            boxShadow: '0 0 30px rgba(139,0,0,0.3), inset 0 0 60px rgba(139,0,0,0.1)',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              marginBottom: '20px',
              paddingBottom: '15px',
              borderBottom: '2px solid rgba(139,0,0,0.5)',
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '30px',
                boxShadow: '0 0 20px rgba(220,38,38,0.5)',
                animation: 'pulse 2s ease-in-out infinite',
              }}>
                🛡️
              </div>
              <div>
                <h2 style={{
                  margin: 0,
                  color: '#ff6b6b',
                  fontSize: '22px',
                  fontWeight: '700',
                }}>Prepare Your Party</h2>
                <p style={{ margin: 0, color: '#f87171', fontSize: '13px' }}>Investment Required: 6,450 GP</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {investments.map((item, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredItem(`inv-${idx}`)}
                  onMouseLeave={() => setHoveredItem(null)}
                  style={{
                    background: hoveredItem === `inv-${idx}` 
                      ? 'rgba(255,255,255,0.1)' 
                      : 'rgba(0,0,0,0.3)',
                    borderRadius: '12px',
                    padding: '18px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    transform: hoveredItem === `inv-${idx}` ? 'translateX(10px) scale(1.02)' : 'translateX(0)',
                    border: hoveredItem === `inv-${idx}` 
                      ? `2px solid ${rarityColors[item.rarity].glow}` 
                      : '2px solid rgba(255,255,255,0.1)',
                    boxShadow: hoveredItem === `inv-${idx}` 
                      ? `0 0 25px ${rarityColors[item.rarity].glow}40` 
                      : 'none',
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '28px' }}>{item.icon}</span>
                      <div>
                        <span style={{
                          color: '#fff',
                          fontWeight: '700',
                          fontSize: '15px',
                          display: 'block',
                        }}>{item.name}</span>
                        <span style={{
                          background: rarityColors[item.rarity].bg,
                          padding: '2px 8px',
                          borderRadius: '10px',
                          fontSize: '10px',
                          color: '#fff',
                          textTransform: 'uppercase',
                          fontWeight: '700',
                        }}>{item.rarity}</span>
                      </div>
                    </div>
                    <span style={{
                      color: '#ff6b6b',
                      fontWeight: '700',
                      fontSize: '14px',
                      background: 'rgba(255,107,107,0.2)',
                      padding: '4px 10px',
                      borderRadius: '8px',
                    }}>-{item.cost}</span>
                  </div>
                  
                  <p style={{
                    color: '#94a3b8',
                    fontSize: '12px',
                    margin: '0 0 10px 0',
                    fontStyle: 'italic',
                    fontFamily: "'Crimson Text', serif",
                  }}>{item.description}</p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {item.items.map((subItem, subIdx) => (
                      <span key={subIdx} style={{
                        background: 'rgba(255,107,107,0.15)',
                        color: '#fca5a5',
                        padding: '4px 10px',
                        borderRadius: '15px',
                        fontSize: '11px',
                        border: '1px solid rgba(255,107,107,0.3)',
                      }}>
                        {subItem}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rewards Column - "Claim Your Treasure" */}
          <div style={{
            background: 'linear-gradient(180deg, rgba(0,100,0,0.2) 0%, rgba(0,60,0,0.3) 100%)',
            borderRadius: '20px',
            padding: '25px',
            border: '2px solid #22c55e',
            boxShadow: '0 0 30px rgba(34,197,94,0.3), inset 0 0 60px rgba(34,197,94,0.1)',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              marginBottom: '20px',
              paddingBottom: '15px',
              borderBottom: '2px solid rgba(34,197,94,0.5)',
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '30px',
                boxShadow: '0 0 20px rgba(34,197,94,0.5)',
                animation: 'pulse 2s ease-in-out infinite',
              }}>
                🏆
              </div>
              <div>
                <h2 style={{
                  margin: 0,
                  color: '#4ade80',
                  fontSize: '22px',
                  fontWeight: '700',
                }}>Claim Your Treasure</h2>
                <p style={{ margin: 0, color: '#86efac', fontSize: '13px' }}>Potential Rewards: +12,847 GP</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {rewards.map((item, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredItem(`rew-${idx}`)}
                  onMouseLeave={() => setHoveredItem(null)}
                  style={{
                    background: hoveredItem === `rew-${idx}` 
                      ? 'rgba(255,255,255,0.1)' 
                      : 'rgba(0,0,0,0.3)',
                    borderRadius: '12px',
                    padding: '18px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    transform: hoveredItem === `rew-${idx}` ? 'translateX(10px) scale(1.02)' : 'translateX(0)',
                    border: hoveredItem === `rew-${idx}` 
                      ? `2px solid ${rarityColors[item.rarity].glow}` 
                      : '2px solid rgba(255,255,255,0.1)',
                    boxShadow: hoveredItem === `rew-${idx}` 
                      ? `0 0 25px ${rarityColors[item.rarity].glow}40` 
                      : 'none',
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '28px' }}>{item.icon}</span>
                      <div>
                        <span style={{
                          color: '#fff',
                          fontWeight: '700',
                          fontSize: '15px',
                          display: 'block',
                        }}>{item.name}</span>
                        <span style={{
                          background: rarityColors[item.rarity].bg,
                          padding: '2px 8px',
                          borderRadius: '10px',
                          fontSize: '10px',
                          color: '#fff',
                          textTransform: 'uppercase',
                          fontWeight: '700',
                        }}>{item.rarity}</span>
                      </div>
                    </div>
                    <span style={{
                      color: '#4ade80',
                      fontWeight: '700',
                      fontSize: '14px',
                      background: 'rgba(74,222,128,0.2)',
                      padding: '4px 10px',
                      borderRadius: '8px',
                    }}>{item.reward}</span>
                  </div>
                  
                  <p style={{
                    color: '#94a3b8',
                    fontSize: '12px',
                    margin: '0 0 10px 0',
                    fontStyle: 'italic',
                    fontFamily: "'Crimson Text', serif",
                  }}>{item.description}</p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {item.items.map((subItem, subIdx) => (
                      <span key={subIdx} style={{
                        background: 'rgba(74,222,128,0.15)',
                        color: '#86efac',
                        padding: '4px 10px',
                        borderRadius: '15px',
                        fontSize: '11px',
                        border: '1px solid rgba(74,222,128,0.3)',
                      }}>
                        {subItem}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {/* Legendary Loot Box */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(255,215,0,0.2) 0%, rgba(255,165,0,0.15) 100%)',
                borderRadius: '12px',
                padding: '20px',
                border: '2px solid #ffd700',
                animation: 'glow 2s ease-in-out infinite',
                marginTop: '10px',
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px',
                }}>
                  <div style={{
                    fontSize: '40px',
                    animation: 'coinSpin 3s linear infinite',
                  }}>🪙</div>
                  <div>
                    <p style={{
                      color: '#ffd700',
                      margin: 0,
                      fontWeight: '700',
                      fontSize: '16px',
                    }}>✨ NET QUEST PROFIT</p>
                    <p style={{
                      color: '#fef3c7',
                      margin: '5px 0 0 0',
                      fontSize: '28px',
                      fontWeight: '800',
                    }}>+{goldCollected.toLocaleString()} GP</p>
                    <p style={{
                      color: '#fcd34d',
                      margin: '5px 0 0 0',
                      fontSize: '12px',
                      fontStyle: 'italic',
                    }}>Returns - Investment = Pure Gold</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Start Quest Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => setQuestStarted(true)}
            disabled={questStarted}
            style={{
              background: questStarted 
                ? 'linear-gradient(135deg, #4b5563 0%, #374151 100%)'
                : 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
              border: 'none',
              padding: '18px 50px',
              borderRadius: '12px',
              color: questStarted ? '#9ca3af' : '#1f2937',
              fontSize: '18px',
              fontWeight: '800',
              cursor: questStarted ? 'default' : 'pointer',
              fontFamily: "'Cinzel', serif",
              letterSpacing: '2px',
              boxShadow: questStarted 
                ? '0 5px 20px rgba(0,0,0,0.3)'
                : '0 10px 40px rgba(251,191,36,0.4), 0 0 60px rgba(251,191,36,0.2)',
              transition: 'all 0.3s ease',
              transform: questStarted ? 'scale(1)' : 'scale(1)',
            }}
            onMouseEnter={(e) => !questStarted && (e.target.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => !questStarted && (e.target.style.transform = 'scale(1)')}
          >
            {questStarted ? '⚔️ QUEST CONQUERED ⚔️' : '⚔️ BEGIN THE QUEST ⚔️'}
          </button>
          
          <p style={{
            color: '#64748b',
            fontSize: '13px',
            marginTop: '20px',
            fontFamily: "'Crimson Text', serif",
            fontStyle: 'italic',
          }}>
            🎓 Wisdom sourced from the Wharton Academy of Commerce
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIQuestAdventure;
