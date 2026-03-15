import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
    const [tema, setTema] = useState('');
    const [messages, setMessages] = useState([]); // Lista para armazenar o histórico
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // Faz o scroll descer automaticamente quando chega mensagem nova
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const enviar = async () => {
        if (!tema || loading) return;

        const perguntaUsuario = tema;
        setTema('');
        setMessages(prev => [...prev, { tipo: 'user', texto: perguntaUsuario }]);
        setLoading(true);

        try {
            const response = await fetch('api/ai/gerar-roteiro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(perguntaUsuario)
            });
            const data = await response.json();
            setMessages(prev => [...prev, { tipo: 'ai', texto: data.roteiro }]);
        } catch (e) {
            setMessages(prev => [...prev, { tipo: 'ai', texto: "Erro na conexão com o servidor." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="veredicta-app">
            <div className="chat-container">
                <header className="top-header">
                    <div className="logo-text">⚖️ VEREDICTA <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>PRO</span></div>
                    <button
                        onClick={() => setMessages([])}
                        className="send-button"
                        style={{
                            background: 'transparent',
                            border: '1px solid #334155',
                            width: 'auto',          // Remove a largura fixa de 40px
                            height: 'auto',         // Remove a altura fixa de 40px
                            padding: '8px 20px',    // Aumenta o espaço interno (cima/baixo e lados)
                            fontSize: '0.9rem',     // Deixa a fonte mais legível
                            fontWeight: '500',       // Deixa o texto um pouco mais robusto
                            borderRadius: '8px',          // Deixa os cantos arredondados
                        }}
                    >
                        Novo chat
                    </button>
                </header>

                <div className="messages-area">
                    {messages.length === 0 && !loading && (
                        <div className="welcome-screen">
                            <h1>Como posso ajudar hoje?</h1>
                            <p style={{ color: '#94a3b8' }}>Transforme suas ideias jurídicas em roteiros de alta performance.</p>
                        </div>
                    )}

                    {/* Renderização do Histórico */}
                    {messages.map((msg, index) => (
                        <div key={index} className={msg.tipo === 'user' ? "user-msg" : "ai-response fade-in"}>
                            <div style={{
                                fontSize: '0.8rem',
                                color: msg.tipo === 'user' ? '#94a3b8' : '#3b82f6',
                                fontWeight: 'bold',
                                marginBottom: '0.5rem'
                            }}>
                                {msg.tipo === 'user' ? 'VOCÊ:' : 'VEDEDICTA AI:'}
                            </div>
                            <div style={{ whiteSpace: 'pre-wrap' }}>{msg.texto}</div>
                        </div>
                    ))}

                    {loading && (
                        <div className="ai-response" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}>
                            <div className="typing-dots">
                                <div className="dot"></div><div className="dot"></div><div className="dot"></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="input-area">
                    <div className="input-wrapper">
                        <input
                            placeholder="Digite o tema jurídico aqui..."
                            value={tema}
                            onChange={(e) => setTema(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && enviar()}
                        />
                        <button className="send-button" onClick={enviar} disabled={loading || !tema}>
                            {loading ? "..." : "↑"}
                        </button>
                    </div>
                    <p style={{ fontSize: '0.7rem', textAlign: 'center', marginTop: '10px', color: '#475569' }}>
                        Veredicta pode cometer erros. Verifique informações importantes.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default App;