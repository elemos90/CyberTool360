/**
 * PM2 Ecosystem Configuration
 * 
 * Este arquivo configura como o PM2 deve rodar a aplicação.
 * Útil para deploy em VPS ou hostings com PM2 instalado.
 * 
 * Uso:
 *   pm2 start ecosystem.config.js
 *   pm2 save
 *   pm2 startup
 */

module.exports = {
  apps: [{
    name: 'cybertool360',
    script: 'server.js',
    
    // Configurações de instância
    instances: 1,
    exec_mode: 'cluster',
    
    // Variáveis de ambiente
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    
    // Logs
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true,
    
    // Auto-restart
    watch: false,
    max_memory_restart: '500M',
    
    // Reiniciar em caso de erro
    autorestart: true,
    max_restarts: 10,
    min_uptime: '10s',
    
    // Configurações adicionais
    kill_timeout: 5000,
    listen_timeout: 3000,
    
    // Source maps para debugging
    source_map_support: true,
    
    // Merge logs
    merge_logs: true,
    
    // Configurar cwd (ajustar conforme necessário)
    // cwd: '/home/cycodene/public_html/cybertool360'
  }]
};
