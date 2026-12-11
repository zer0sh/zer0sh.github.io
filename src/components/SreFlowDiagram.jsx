import React, { useState } from 'react';

const NODES_DATA = {
  en: {
    telemetry: {
      id: 'telemetry',
      step: '01',
      lane: 'core',
      label: 'Metrics & Logs',
      sub: 'Live Observability',
      tools: ['Prometheus', 'Grafana', 'Loki', 'Netdata'],
      detail:
        'Continuous visibility across Linux hosts, containers, and services. Every signal starts with clean metrics, structured logs, and latency baselines.',
    },
    anomaly: {
      id: 'anomaly',
      step: '02A',
      lane: 'preventive',
      label: 'Early Detection',
      sub: 'Drift & Trends',
      tools: ['SLO Alerts', 'PromQL', 'Health Probes'],
      detail:
        'Catching memory leaks, disk saturation, or error-budget burn before users ever notice an outage.',
    },
    hardening: {
      id: 'hardening',
      step: '03A',
      lane: 'preventive',
      label: 'Preventive Fix',
      sub: 'Proactive Hardening',
      tools: ['Resource Limits', 'Sysctl', 'RBAC'],
      detail:
        'Tightening limits, timeouts, and permissions early so small anomalies never cascade into production incidents.',
    },
    alert: {
      id: 'alert',
      step: '02B',
      lane: 'incident',
      label: 'Live Incident',
      sub: 'Alert Triggered',
      tools: ['Pager / Webhook', 'HTTP 5xx', 'Uptime'],
      detail:
        'When production breaks, the priority is clear blast-radius containment and fast, noisy-free signal triage.',
    },
    triage: {
      id: 'triage',
      step: '03B',
      lane: 'incident',
      label: 'Calm Triage',
      sub: 'Trace & Isolate',
      tools: ['journalctl', 'strace', 'tcpdump', 'kubectl'],
      detail:
        'Stay calm, read the actual logs and kernel/network signals, and separate symptoms from what really changed.',
    },
    rootcause: {
      id: 'rootcause',
      step: '04',
      lane: 'core',
      label: 'Root Cause',
      sub: 'Verified Diagnosis',
      tools: ['RCA', 'Post-Mortem', 'Repro'],
      detail:
        'Confirm the exact root cause with evidence—never guess or apply blind restarts without understanding why it failed.',
    },
    automate: {
      id: 'automate',
      step: '05',
      lane: 'core',
      label: 'Automate Fix',
      sub: 'Code Over Manual',
      tools: ['Bash', 'Python', 'Ansible', 'Terraform'],
      detail:
        'Turn the resolution into repeatable scripts, infrastructure-as-code, or self-healing checks so it never happens twice.',
    },
    gitops: {
      id: 'gitops',
      step: '06',
      lane: 'core',
      label: 'GitOps & CI/CD',
      sub: 'Zero Toil Delivery',
      tools: ['GitHub Actions', 'Docker', 'PR Checks'],
      detail:
        'Ship the fix through versioned pipelines with automated tests—leaving the team with less manual toil and higher confidence.',
    },
  },
  es: {
    telemetry: {
      id: 'telemetry',
      step: '01',
      lane: 'core',
      label: 'Métricas y Logs',
      sub: 'Observabilidad en Vivo',
      tools: ['Prometheus', 'Grafana', 'Loki', 'Netdata'],
      detail:
        'Visibilidad continua sobre servidores Linux, contenedores y servicios. Todo parte de métricas limpias, logs estructurados y líneas base claras.',
    },
    anomaly: {
      id: 'anomaly',
      step: '02A',
      lane: 'preventive',
      label: 'Detección Temprana',
      sub: 'Anomalías y Tendencias',
      tools: ['Alertas SLO', 'PromQL', 'Health Probes'],
      detail:
        'Detectar fugas de memoria, saturación de disco o degradación de latencia antes de que afecten a los usuarios.',
    },
    hardening: {
      id: 'hardening',
      step: '03A',
      lane: 'preventive',
      label: 'Ajuste Preventivo',
      sub: 'Antes de que se Rompa',
      tools: ['Resource Limits', 'Sysctl', 'RBAC'],
      detail:
        'Ajustar límites, timeouts y permisos a tiempo para que una pequeña anomalía nunca escale a caída en producción.',
    },
    alert: {
      id: 'alert',
      step: '02B',
      lane: 'incident',
      label: 'Alerta / Incidente',
      sub: 'Señal en Producción',
      tools: ['Webhooks', 'HTTP 5xx', 'Uptime'],
      detail:
        'Cuando algo falla en producción, la prioridad es acotar el impacto y enfocarse en señales reales sin ruido.',
    },
    triage: {
      id: 'triage',
      step: '03B',
      lane: 'incident',
      label: 'Revisar con Calma',
      sub: 'Rastrear y Aislar',
      tools: ['journalctl', 'strace', 'tcpdump', 'kubectl'],
      detail:
        'Mantener la cabeza fría, revisar logs y estado del sistema para separar los síntomas de lo que realmente cambió.',
    },
    rootcause: {
      id: 'rootcause',
      step: '04',
      lane: 'core',
      label: 'Causa Raíz Real',
      sub: 'Diagnóstico Verificado',
      tools: ['RCA', 'Post-Mortem', 'Repro'],
      detail:
        'Confirmar con evidencia por qué falló el sistema. Nunca reiniciar a ciegas sin entender el origen del problema.',
    },
    automate: {
      id: 'automate',
      step: '05',
      lane: 'core',
      label: 'Automatizar',
      sub: 'Código > Manual',
      tools: ['Bash', 'Python', 'Ansible', 'Terraform'],
      detail:
        'Convertir la solución en scripts reproducibles o infraestructura como código para que el mismo fallo no vuelva a ocurrir.',
    },
    gitops: {
      id: 'gitops',
      step: '06',
      lane: 'core',
      label: 'GitOps & CI/CD',
      sub: 'Menos Trabajo Manual',
      tools: ['GitHub Actions', 'Docker', 'Checks'],
      detail:
        'Desplegar la mejora mediante pipelines versionados y verificados, reduciendo trabajo repetitivo y dando tranquilidad al equipo.',
    },
  },
};

// Desktop SVG coordinates (960 x 320 viewBox)
const DESKTOP_POSITIONS = {
  telemetry: { x: 24, y: 118, w: 174, h: 78 },
  anomaly: { x: 254, y: 36, w: 176, h: 74 },
  hardening: { x: 486, y: 36, w: 176, h: 74 },
  alert: { x: 254, y: 206, w: 176, h: 74 },
  triage: { x: 486, y: 206, w: 176, h: 74 },
  rootcause: { x: 722, y: 36, w: 214, h: 74 },
  automate: { x: 722, y: 128, w: 214, h: 74 },
  gitops: { x: 722, y: 218, w: 214, h: 74 },
};

const EDGES = [
  {
    id: 'telemetry-anomaly',
    from: 'telemetry',
    to: 'anomaly',
    lane: 'preventive',
    d: 'M 198 142 C 228 142, 224 73, 254 73',
  },
  {
    id: 'anomaly-hardening',
    from: 'anomaly',
    to: 'hardening',
    lane: 'preventive',
    d: 'M 430 73 L 486 73',
  },
  {
    id: 'hardening-rootcause',
    from: 'hardening',
    to: 'rootcause',
    lane: 'preventive',
    d: 'M 662 73 L 722 73',
  },
  {
    id: 'telemetry-alert',
    from: 'telemetry',
    to: 'alert',
    lane: 'incident',
    d: 'M 198 172 C 228 172, 224 243, 254 243',
  },
  {
    id: 'alert-triage',
    from: 'alert',
    to: 'triage',
    lane: 'incident',
    d: 'M 430 243 L 486 243',
  },
  {
    id: 'triage-rootcause',
    from: 'triage',
    to: 'rootcause',
    lane: 'incident',
    d: 'M 662 243 C 696 243, 688 73, 722 73',
  },
  {
    id: 'rootcause-automate',
    from: 'rootcause',
    to: 'automate',
    lane: 'core',
    d: 'M 829 110 L 829 128',
  },
  {
    id: 'automate-gitops',
    from: 'automate',
    to: 'gitops',
    lane: 'core',
    d: 'M 829 202 L 829 218',
  },
];

const LANE_COLORS = {
  core: {
    stroke: '#10b981',
    badgeBg: 'bg-[#10b981]/10',
    badgeText: 'text-[#10b981]',
    badgeBorder: 'border-[#10b981]/30',
    labelEn: 'CORE FLOW',
    labelEs: 'FLUJO BASE',
  },
  preventive: {
    stroke: '#38bdf8',
    badgeBg: 'bg-[#38bdf8]/10',
    badgeText: 'text-[#38bdf8]',
    badgeBorder: 'border-[#38bdf8]/30',
    labelEn: 'PREVENTIVE PATH',
    labelEs: 'RUTA PREVENTIVA',
  },
  incident: {
    stroke: '#f59e0b',
    badgeBg: 'bg-[#f59e0b]/10',
    badgeText: 'text-[#f59e0b]',
    badgeBorder: 'border-[#f59e0b]/30',
    labelEn: 'INCIDENT RESPONSE',
    labelEs: 'RESPUESTA A INCIDENTE',
  },
};

export const SreFlowDiagram = ({ lang }) => {
  const [selectedId, setSelectedId] = useState('telemetry');
  const [pathFilter, setPathFilter] = useState('all'); // 'all' | 'preventive' | 'incident'

  const nodes = NODES_DATA[lang === 'es' ? 'es' : 'en'];
  const selectedNode = nodes[selectedId] || nodes.telemetry;
  const selectedLane = LANE_COLORS[selectedNode.lane];

  const isNodeDimmed = (node) => {
    if (pathFilter === 'all') return false;
    if (node.lane === 'core') return false;
    return node.lane !== pathFilter;
  };

  const isEdgeDimmed = (edge) => {
    if (pathFilter === 'all') return false;
    if (edge.lane === 'core') return false;
    return edge.lane !== pathFilter;
  };

  const mobileOrder = [
    'telemetry',
    ...(pathFilter === 'incident'
      ? ['alert', 'triage']
      : pathFilter === 'preventive'
      ? ['anomaly', 'hardening']
      : ['anomaly', 'hardening', 'alert', 'triage']),
    'rootcause',
    'automate',
    'gitops',
  ];

  return (
    <div className="bg-[#0c0e14] border border-[#131722] rounded-sm overflow-hidden">
      {/* Top Toolbar: Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#131722] bg-[#07080b]/60 font-mono text-[0.7rem]">
        <div className="flex items-center gap-2 text-[#64748b]">
          <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
          <span className="uppercase tracking-[0.18em]">
            {lang === 'es' ? 'TOPOLOGÍA INTERACTIVA' : 'INTERACTIVE TOPOLOGY'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: lang === 'es' ? 'Todas' : 'All Paths', dot: 'bg-[#10b981]' },
            { id: 'preventive', label: lang === 'es' ? 'Preventiva' : 'Preventive', dot: 'bg-[#38bdf8]' },
            { id: 'incident', label: lang === 'es' ? 'Incidente' : 'Incident', dot: 'bg-[#f59e0b]' },
          ].map((btn) => {
            const active = pathFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setPathFilter(btn.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border transition-colors uppercase tracking-wider ${
                  active
                    ? 'bg-[#131722] border-[#10b981]/60 text-white font-bold'
                    : 'bg-transparent border-[#131722] text-[#64748b] hover:text-white hover:border-[#1e293b]'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${btn.dot}`} />
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Interactive SVG Topology */}
      <div className="hidden md:block p-4 sm:p-5">
        <svg
          viewBox="0 0 960 318"
          className="w-full h-auto select-none"
          role="img"
          aria-label={
            lang === 'es'
              ? 'Diagrama interactivo de cómo abordo problemas en producción'
              : 'Interactive diagram of how I approach production problems'
          }
        >
          <defs>
            <pattern id="sre-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#1a2030" />
            </pattern>
            <marker
              id="arrow-core"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10b981" />
            </marker>
            <marker
              id="arrow-preventive"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8" />
            </marker>
            <marker
              id="arrow-incident"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b" />
            </marker>
          </defs>

          {/* Subtle blueprint dot grid */}
          <rect x="0" y="0" width="960" height="318" fill="url(#sre-grid)" rx="4" />

          {/* Lane Watermark Labels */}
          <text
            x="254"
            y="22"
            fill="#38bdf8"
            fillOpacity={pathFilter === 'incident' ? 0.25 : 0.75}
            fontSize="10"
            fontFamily="ui-monospace, Menlo, monospace"
            letterSpacing="2"
          >
            {lang === 'es' ? '// RUTA PREVENTIVA' : '// PREVENTIVE PATH'}
          </text>
          <text
            x="254"
            y="302"
            fill="#f59e0b"
            fillOpacity={pathFilter === 'preventive' ? 0.25 : 0.75}
            fontSize="10"
            fontFamily="ui-monospace, Menlo, monospace"
            letterSpacing="2"
          >
            {lang === 'es' ? '// RESPUESTA A INCIDENTE' : '// INCIDENT RESPONSE'}
          </text>

          {/* Edges + Animated Signal Packets */}
          {EDGES.map((edge, idx) => {
            const dimmed = isEdgeDimmed(edge);
            const color = LANE_COLORS[edge.lane].stroke;
            const isConnectedToSelected =
              edge.from === selectedId || edge.to === selectedId;

            return (
              <g key={edge.id} opacity={dimmed ? 0.16 : 1} className="transition-opacity duration-300">
                <path
                  d={edge.d}
                  fill="none"
                  stroke={color}
                  strokeWidth={isConnectedToSelected ? 2.4 : 1.6}
                  strokeOpacity={isConnectedToSelected ? 0.95 : 0.5}
                  strokeDasharray={edge.lane === 'incident' ? '5 4' : undefined}
                  markerEnd={`url(#arrow-${edge.lane})`}
                />
                {!dimmed && (
                  <circle r="3" fill={color}>
                    <animateMotion
                      dur={`${2.6 + (idx % 3) * 0.5}s`}
                      repeatCount="indefinite"
                      path={edge.d}
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {Object.entries(DESKTOP_POSITIONS).map(([id, pos]) => {
            const node = nodes[id];
            const isSelected = selectedId === id;
            const dimmed = isNodeDimmed(node);
            const accent = LANE_COLORS[node.lane].stroke;

            return (
              <g
                key={id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onClick={() => setSelectedId(id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                opacity={dimmed ? 0.28 : 1}
                className="cursor-pointer transition-opacity duration-300 focus:outline-none"
              >
                {/* Node Card */}
                <rect
                  width={pos.w}
                  height={pos.h}
                  rx="4"
                  fill={isSelected ? '#111622' : '#090b10'}
                  stroke={isSelected ? accent : '#1e293b'}
                  strokeWidth={isSelected ? 1.8 : 1}
                />

                {/* Top accent bar */}
                <rect
                  x="0"
                  y="0"
                  width={pos.w}
                  height="3"
                  rx="2"
                  fill={accent}
                  fillOpacity={isSelected ? 1 : 0.45}
                />

                {/* Step Tag */}
                <text
                  x="12"
                  y="21"
                  fill={accent}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="ui-monospace, Menlo, monospace"
                  letterSpacing="1.2"
                >
                  {node.step}
                </text>

                {/* Status Dot */}
                <circle
                  cx={pos.w - 14}
                  cy="17"
                  r="3.2"
                  fill={isSelected ? accent : '#334155'}
                />

                {/* Title */}
                <text
                  x="12"
                  y="42"
                  fill="#ffffff"
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
                >
                  {node.label}
                </text>

                {/* Subtitle */}
                <text
                  x="12"
                  y="60"
                  fill="#94a3b8"
                  fontSize="11"
                  fontFamily="ui-monospace, Menlo, monospace"
                >
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Vertical Flow */}
      <div className="md:hidden p-4 space-y-2.5">
        {mobileOrder.map((id, idx) => {
          const node = nodes[id];
          const isSelected = selectedId === id;
          const lane = LANE_COLORS[node.lane];

          return (
            <React.Fragment key={id}>
              <button
                type="button"
                onClick={() => setSelectedId(id)}
                className={`w-full text-left p-3.5 rounded-sm border transition-colors ${
                  isSelected
                    ? 'bg-[#111622] border-[#10b981]'
                    : 'bg-[#090b10] border-[#131722] hover:border-[#1e293b]'
                }`}
              >
                <div className="flex items-center justify-between mb-1 font-mono text-[0.68rem]">
                  <span className={`font-bold ${lane.badgeText}`}>
                    {node.step} · {lang === 'es' ? lane.labelEs : lane.labelEn}
                  </span>
                  <span className="text-[#64748b]">{isSelected ? '●' : '○'}</span>
                </div>
                <div className="text-sm font-bold text-white">{node.label}</div>
                <div className="font-mono text-xs text-[#94a3b8] mt-0.5">{node.sub}</div>
              </button>
              {idx < mobileOrder.length - 1 && (
                <div className="flex justify-center text-[#10b981]/60 font-mono text-xs leading-none">
                  ↓
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Node Inspector Panel */}
      <div className="border-t border-[#131722] bg-[#07080b]/80 px-4 sm:px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem]">
            <span
              className={`px-2 py-0.5 rounded-sm border uppercase tracking-wider font-bold ${selectedLane.badgeBg} ${selectedLane.badgeText} ${selectedLane.badgeBorder}`}
            >
              {selectedNode.step} · {lang === 'es' ? selectedLane.labelEs : selectedLane.labelEn}
            </span>
            <span className="text-white font-bold">{selectedNode.label}</span>
          </div>
          <p className="text-sm text-[#cbd5e1] leading-relaxed">{selectedNode.detail}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 lg:justify-end shrink-0">
          {selectedNode.tools.map((tool) => (
            <span
              key={tool}
              className="font-mono text-[0.7rem] px-2.5 py-1 bg-[#0c0e14] border border-[#1a2030] text-[#94a3b8] rounded-sm"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
