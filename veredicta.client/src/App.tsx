import { useState, useEffect, useRef } from 'react';
import './App.css';

type Message = { tipo: 'user' | 'ai'; texto: string };
type ChatEntry = { id: number; titulo: string; conteudo: Message[] };

function App() {
    const [tema, setTema] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const [historico, setHistorico] = useState<ChatEntry[]>([]);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const carregarChat = (chatRecuperado) => {
        setMessages(chatRecuperado.conteudo);
        if (window.innerWidth < 768) setIsSidebarOpen(false);
    };

    const novoChat = () => {
        setMessages([]);
        setTema('');
        if (window.innerWidth < 768) setIsSidebarOpen(false);
    };

    const enviar = async () => {
        if (!tema || loading) return;

        const perguntaUsuario = tema;
        const novasMensagens = [...messages, { tipo: 'user', texto: perguntaUsuario }];

        setTema('');
        setMessages(novasMensagens);
        setLoading(true);

        try {
            const response = await fetch('api/ai/gerar-roteiro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(perguntaUsuario)
            });
            const data = await response.json();
            const mensagensComResposta = [...novasMensagens, { tipo: 'ai', texto: data.roteiro }];

            setMessages(mensagensComResposta);

            setHistorico(prev => {
                const titulo = perguntaUsuario.substring(0, 20) + "...";
                return [{ id: Date.now(), titulo, conteudo: mensagensComResposta }, ...prev];
            });

        } catch (e) {
            setMessages(prev => [...prev, { tipo: 'ai', texto: "Erro na conexão com o servidor." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="veredicta-app">
            {/* Overlay: Importante para fechar o menu no mobile */}
            {isSidebarOpen && <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>}

            <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <button onClick={novoChat} className="sidebar-new-btn">
                    + Novo chat
                </button>
                <div className="sidebar-list">
                    {historico.map(item => (
                        <div key={item.id} className="sidebar-item" onClick={() => carregarChat(item)}>
                            💬 {item.titulo}
                        </div>
                    ))}
                </div>
            </aside>

            <div className="chat-container">
                <header className="top-header">
                    <div className="header-left">
                        {/* Botão Hambúrguer: Agora com estilo garantido */}
                        <button className="hamburger" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                            ☰
                        </button>
                        <div className="logo-text">⚖️ VEREDICTA <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>PRO</span></div>
                    </div>
                    <button onClick={novoChat} className="send-button-header">Novo chat</button>
                </header>

                <div className="messages-area">
                    {messages.length === 0 && !loading && (
                        <div className="welcome-screen">
                            
                            <h1 style={{ color: '#94a3b8' }}>Como posso ajudar hoje?</h1>
                            
                            
                            <p style={{ color: '#94a3b8' }}>Transforme suas ideias jurídicas em roteiros de alta performance.</p>
                        </div>
                    )}

                    {messages.map((msg, index) => (
                        <div key={index} className={msg.tipo === 'user' ? "user-msg-row" : "ai-msg-row"}>
                            <div className="msg-content">
                                <div className="msg-label">
                                    {msg.tipo === 'user' ? 'VOCÊ:' : 'VEREDICTA AI:'}
                                </div>
                                <div className="msg-text">{msg.texto}</div>
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="ai-msg-row">
                            <div className="msg-content">
                                <div className="typing-dots"><div className="dot"></div><div className="dot"></div><div className="dot"></div></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="input-area">
                    <div className="input-wrapper">
                        <input
                            placeholder="Digite o tema aqui..."
                            value={tema}
                            onChange={(e) => setTema(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && enviar()}
                        />
                        <button className="send-button" onClick={enviar} disabled={loading || !tema}>
                            {loading ? "..." : "↑"}
                        </button>
                    </div>
                    <p className="disclaimer">Veredicta pode cometer erros. Verifique informações importantes.</p>
                </div>
            </div>
        </div>
    );
}

export default App;