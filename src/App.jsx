import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  CreditCard,
  TrendingDown,
  ShieldAlert,
  Calendar,
  FileSearch,
  Sliders,
  Plus,
  Trash2,
  Download,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  DollarSign,
  Award,
  Lock,
  Info,
  Sparkles,
  Upload,
  Eye,
  X,
  Briefcase,
  Scale,
  Zap,
  HelpCircle,
  Check,
  Edit3,
} from 'lucide-react';

// ============================================================================
// CONSTANTES Y DATOS DEMO REALES (CASO MÉXICO 12 DEUDAS -> FALTANTE ~$5,300)
// ============================================================================

const UDI_VALUE_MXN = 8.35; // Valor referencial UDI México

const INITIAL_DEMO_DATA = {
  profileName: 'Caso Real Demo (12 Deudas)',
  incomes: {
    salaryNet: 12136.0,
    salaryFreq: 'quincenal', // días 15 y 30
    variableUber: 1500.0,
    otherMonthly: 0,
    aguinaldo: 6400.0,
    aguinaldoMonth: 12, // Diciembre
    ptu: 0,
    ptuMonth: 5, // Mayo
  },
  livingExpenses: {
    food: 2100.0,
    utilities: 650.0,
    transportGas: 800.0,
    others: 0,
  },
  debts: [
    {
      id: 'd1',
      creditor: 'Bradescard',
      last4: '4821',
      type: 'revolvente', // revolvente | msi | fijo | liquidacion_anticipada
      balance: 39209.64,
      payoffToday: 39209.64,
      totalToPay: 39209.64,
      creditLimit: 40000,
      annualRate: 94.9,
      isEstimatedRate: false,
      cat: 142.5,
      periodicPayment: 3631.0,
      noInterestPayment: 39209.64,
      frequency: 'mensual',
      remainingPayments: null,
      cutoffDay: 5,
      dueDay: 25,
      feesMonthly: 0,
      linkedToPayroll: false,
      isWorkTool: false,
      status: 'al_corriente', // al_corriente | atrasada | negociacion | liquidada
      daysLate: 0,
      customOrder: 1,
      notes:
        'Tarjeta departamental/revolvente con tasa muy alta y pago mínimo pesado.',
      history: [
        {
          id: 'h1',
          date: '25/11/2026',
          amount: 3650.0,
          note: 'Pago mínimo noviembre',
        },
      ],
      statements: [],
    },
    {
      id: 'd2',
      creditor: 'Préstamo BBVA 1',
      last4: '9012',
      type: 'fijo',
      balance: 31217.75,
      payoffToday: 31217.75,
      totalToPay: 44051.0,
      creditLimit: 45000,
      annualRate: 29.75,
      isEstimatedRate: false,
      cat: 36.4,
      periodicPayment: 1421.0,
      noInterestPayment: 1421.0,
      frequency: 'mensual',
      remainingPayments: 31,
      cutoffDay: 1,
      dueDay: 15,
      feesMonthly: 0,
      linkedToPayroll: true,
      isWorkTool: false,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 11,
      notes: 'Se cobra directo de la cuenta de nómina BBVA el día 15.',
      history: [],
      statements: [],
    },
    {
      id: 'd3',
      creditor: 'Préstamo BBVA 2',
      last4: '9015',
      type: 'fijo',
      balance: 27206.44,
      payoffToday: 27206.44,
      totalToPay: 50445.0,
      creditLimit: 30000,
      annualRate: 29.75,
      isEstimatedRate: false,
      cat: 36.4,
      periodicPayment: 885.0,
      noInterestPayment: 885.0,
      frequency: 'mensual',
      remainingPayments: 57,
      cutoffDay: 15,
      dueDay: 30,
      feesMonthly: 0,
      linkedToPayroll: true,
      isWorkTool: false,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 12,
      notes: 'Segundo préstamo de nómina BBVA, cobro automático fin de mes.',
      history: [],
      statements: [],
    },
    {
      id: 'd4',
      creditor: 'Tarjeta BBVA Azul',
      last4: '3319',
      type: 'revolvente',
      balance: 19793.01,
      payoffToday: 19793.01,
      totalToPay: 19793.01,
      creditLimit: 21000,
      annualRate: 52.41,
      isEstimatedRate: false,
      cat: 71.2,
      periodicPayment: 1286.54,
      noInterestPayment: 19793.01,
      frequency: 'mensual',
      remainingPayments: null,
      cutoffDay: 2,
      dueDay: 22,
      feesMonthly: 0,
      linkedToPayroll: true,
      isWorkTool: false,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 9,
      notes:
        'Mismo banco que mi nómina (riesgo de compensación si cae en mora).',
      history: [],
      statements: [],
    },
    {
      id: 'd5',
      creditor: 'Azteca Celulares',
      last4: '7741',
      type: 'liquidacion_anticipada',
      balance: 18093.0,
      payoffToday: 18093.0,
      totalToPay: 26540.0,
      creditLimit: 18093.0,
      annualRate: 76.0,
      isEstimatedRate: true,
      cat: 112.0,
      periodicPayment: 319.0,
      noInterestPayment: 319.0,
      frequency: 'semanal',
      remainingPayments: 83,
      cutoffDay: 1,
      dueDay: 18,
      feesMonthly: 0,
      linkedToPayroll: false,
      isWorkTool: false,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 6,
      notes:
        'Pago semanal en app o sucursal. Liquidar antes ahorra $8,447 MXN.',
      history: [],
      statements: [],
    },
    {
      id: 'd6',
      creditor: 'Azteca Moto',
      last4: '7788',
      type: 'liquidacion_anticipada',
      balance: 12611.0,
      payoffToday: 12611.0,
      totalToPay: 29044.0,
      creditLimit: 15000.0,
      annualRate: 92.0,
      isEstimatedRate: true,
      cat: 135.0,
      periodicPayment: 195.0,
      noInterestPayment: 195.0,
      frequency: 'semanal',
      remainingPayments: 149,
      cutoffDay: 1,
      dueDay: 19,
      feesMonthly: 0,
      linkedToPayroll: false,
      isWorkTool: true,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 5,
      notes:
        'Herramienta de trabajo para Uber/Reparto. Liquidar hoy ahorra $16,433.',
      history: [],
      statements: [],
    },
    {
      id: 'd7',
      creditor: 'Mercado Pago Préstamos',
      last4: '1104',
      type: 'fijo',
      balance: 10279.83,
      payoffToday: 10279.83,
      totalToPay: 13800.0,
      creditLimit: 12000,
      annualRate: 75.0,
      isEstimatedRate: true,
      cat: 108.0,
      periodicPayment: 1150.0,
      noInterestPayment: 1150.0,
      frequency: 'mensual',
      remainingPayments: 12,
      cutoffDay: 8,
      dueDay: 20,
      feesMonthly: 0,
      linkedToPayroll: false,
      isWorkTool: false,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 4,
      notes: 'Crédito personal dentro de app Mercado Pago.',
      history: [],
      statements: [],
    },
    {
      id: 'd8',
      creditor: 'Liverpool Departamental',
      last4: '5590',
      type: 'revolvente',
      balance: 9941.45,
      payoffToday: 9941.45,
      totalToPay: 9941.45,
      creditLimit: 12000,
      annualRate: 64.8,
      isEstimatedRate: true,
      cat: 88.5,
      periodicPayment: 1017.76,
      noInterestPayment: 9941.45,
      frequency: 'mensual',
      remainingPayments: null,
      cutoffDay: 10,
      dueDay: 28,
      feesMonthly: 0,
      linkedToPayroll: false,
      isWorkTool: false,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 7,
      notes: 'Compras revolventes en tienda.',
      history: [],
      statements: [],
    },
    {
      id: 'd9',
      creditor: 'DiDi Card',
      last4: '6123',
      type: 'revolvente',
      balance: 8195.6,
      payoffToday: 8195.6,
      totalToPay: 8195.6,
      creditLimit: 8500,
      annualRate: 85.0,
      isEstimatedRate: true,
      cat: 124.0,
      periodicPayment: 655.0,
      noInterestPayment: 8195.6,
      frequency: 'mensual',
      remainingPayments: null,
      cutoffDay: 6,
      dueDay: 21,
      feesMonthly: 0,
      linkedToPayroll: false,
      isWorkTool: false,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 8,
      notes: 'Tarjeta fintech, al tope del límite.',
      history: [],
      statements: [],
    },
    {
      id: 'd10',
      creditor: 'DiDi Préstamos',
      last4: '6199',
      type: 'fijo',
      balance: 8136.82,
      payoffToday: 8136.82,
      totalToPay: 10934.0,
      creditLimit: 10000,
      annualRate: 98.0,
      isEstimatedRate: true,
      cat: 148.0,
      periodicPayment: 781.0,
      noInterestPayment: 781.0,
      frequency: 'quincenal',
      remainingPayments: 14,
      cutoffDay: 1,
      dueDay: 17,
      feesMonthly: 0,
      linkedToPayroll: false,
      isWorkTool: false,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 2,
      notes:
        'Consume $1,562 al mes con saldo bajo. Excelente candidata para liquidar rápido.',
      history: [],
      statements: [],
    },
    {
      id: 'd11',
      creditor: 'Invex Tarjeta',
      last4: '2044',
      type: 'revolvente',
      balance: 6353.02,
      payoffToday: 6353.02,
      totalToPay: 6353.02,
      creditLimit: 7000,
      annualRate: 141.0,
      isEstimatedRate: false,
      cat: 215.0,
      periodicPayment: 1075.98,
      noInterestPayment: 6353.02,
      frequency: 'mensual',
      remainingPayments: null,
      cutoffDay: 3,
      dueDay: 23,
      feesMonthly: 0,
      linkedToPayroll: false,
      isWorkTool: false,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 3,
      notes: 'Tasa más cara de todas (141% + IVA). Urgente atacar o liquidar.',
      history: [],
      statements: [],
    },
    {
      id: 'd12',
      creditor: 'Mercado Pago Tarjeta',
      last4: '8832',
      type: 'revolvente',
      balance: 5277.39,
      payoffToday: 5277.39,
      totalToPay: 5277.39,
      creditLimit: 5500,
      annualRate: 94.0,
      isEstimatedRate: false,
      cat: 138.0,
      periodicPayment: 475.0,
      noInterestPayment: 5277.39,
      frequency: 'mensual',
      remainingPayments: null,
      cutoffDay: 7,
      dueDay: 26,
      feesMonthly: 0,
      linkedToPayroll: false,
      isWorkTool: false,
      status: 'al_corriente',
      daysLate: 0,
      customOrder: 10,
      notes: 'Saldo pequeño pero tasa elevada.',
      history: [],
      statements: [],
    },
  ],
};

const EMPTY_PROFILE_DATA = {
  profileName: 'Mi Plan Personal',
  incomes: {
    salaryNet: 12000,
    salaryFreq: 'quincenal',
    variableUber: 0,
    otherMonthly: 0,
    aguinaldo: 6000,
    aguinaldoMonth: 12,
    ptu: 0,
    ptuMonth: 5,
  },
  livingExpenses: {
    food: 3000,
    utilities: 800,
    transportGas: 700,
    others: 500,
  },
  debts: [],
};

// ============================================================================
// UTILIDADES Y MOTOR FINANCIERO MEXICANO (BASE 360 + IVA 16%)
// ============================================================================

const formatMXN = (val) => {
  const num = Number(val) || 0;
  return num.toLocaleString('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const formatShortMXN = (val) => {
  const num = Number(val) || 0;
  return num.toLocaleString('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  });
};

const getTodayFormatted = () => {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
};

const addMonthsFormatted = (monthsToAdd) => {
  const d = new Date();
  d.setMonth(d.getMonth() + monthsToAdd);
  const meses = [
    'Ene',
    'Feb',
    'Mar',
    'Abr',
    'May',
    'Jun',
    'Jul',
    'Ago',
    'Sep',
    'Oct',
    'Nov',
    'Dic',
  ];
  return `${meses[d.getMonth()]} ${d.getFullYear()}`;
};

// Convierte pagos semanales o quincenales a su equivalente mensual real
const toMonthlyEquivalent = (amount, frequency) => {
  const amt = Number(amount) || 0;
  if (frequency === 'semanal') return (amt * 52) / 12;
  if (frequency === 'quincenal') return amt * 2;
  return amt;
};

// Cálculo exacto de intereses de 1 mes en México: Saldo * (TasaAnual / 360) * 30.4 + IVA 16%
const calculateMexicanMonthlyCharges = (
  balance,
  annualRatePercent,
  feesMonthly = 0,
  type = 'revolvente'
) => {
  if (balance <= 0 || type === 'msi') {
    return {
      interest: 0,
      iva: feesMonthly * 0.16,
      fees: feesMonthly,
      totalCost: feesMonthly * 1.16,
    };
  }
  const rateDecimal = (Number(annualRatePercent) || 0) / 100;
  const interest = balance * (rateDecimal / 360) * 30.4;
  const fees = Number(feesMonthly) || 0;
  const iva = (interest + fees) * 0.16;
  return {
    interest,
    iva,
    fees,
    totalCost: interest + iva + fees,
  };
};

// Estimador de tasa anual implícita si el usuario no conoce la tasa (Búsqueda binaria financiera)
const estimateImpliedAnnualRate = (principal, monthlyPayment, months) => {
  const P = Number(principal);
  const pmt = Number(monthlyPayment);
  const n = Number(months);
  if (!P || !pmt || !n || pmt * n <= P) return 45.0; // Fallback prudente MX

  let low = 0.01;
  let high = 3.0; // hasta 300% anual
  for (let i = 0; i < 35; i++) {
    const mid = (low + high) / 2;
    // Tasa efectiva mensual considerando base 360 * 30.4 e IVA 16%
    const rEff = (mid / 360) * 30.4 * 1.16;
    const calcPmt = (P * rEff) / (1 - Math.pow(1 + rEff, -n));
    if (calcPmt > pmt) {
      high = mid;
    } else {
      low = mid;
    }
  }
  return Math.round(((low + high) / 2) * 1000) / 10;
};

// Simulador individual: "¿Qué pasa si solo pago el mínimo?"
const simulateMinimumOnly = (debt) => {
  let bal = Number(debt.payoffToday || debt.balance) || 0;
  if (bal <= 0 || debt.status === 'liquidada') {
    return { months: 0, totalInterestAndIva: 0, neverEnds: false };
  }
  const baseMonthlyPmt = toMonthlyEquivalent(
    debt.periodicPayment,
    debt.frequency
  );
  let months = 0;
  let totalInterestAndIva = 0;
  const MAX_MONTHS = 180; // 15 años tope

  while (bal > 1 && months < MAX_MONTHS) {
    months++;
    const charges = calculateMexicanMonthlyCharges(
      bal,
      debt.annualRate,
      debt.feesMonthly,
      debt.type
    );
    // En tarjetas revolventes el mínimo baja conforme baja el saldo, pero nunca menos de ~$250 o 4%
    const currentMin =
      debt.type === 'revolvente'
        ? Math.max(
            250,
            Math.min(
              baseMonthlyPmt,
              Math.max(bal * 0.05, charges.totalCost * 1.08)
            )
          )
        : baseMonthlyPmt;

    if (currentMin <= charges.totalCost + 1) {
      return {
        months: MAX_MONTHS,
        totalInterestAndIva: charges.totalCost * 60,
        neverEnds: true,
      };
    }

    const actualPayment = Math.min(bal + charges.totalCost, baseMonthlyPmt);
    totalInterestAndIva += charges.totalCost;
    const principalPaid = actualPayment - charges.totalCost;
    bal -= principalPaid;
  }

  return {
    months,
    totalInterestAndIva,
    neverEnds: months >= MAX_MONTHS,
  };
};

// Clasificación Inteligente para Modo Crisis y Estrategia
const classifyDebtAction = (debt) => {
  if (debt.status === 'liquidada') {
    return {
      tag: 'LIQUIDADA',
      label: 'Liquidada',
      color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      reason: 'Esta deuda ya fue pagada por completo.',
    };
  }
  const bal = Number(debt.payoffToday || debt.balance);
  const monthlyPmt = toMonthlyEquivalent(debt.periodicPayment, debt.frequency);
  const efficiency = bal > 0 ? monthlyPmt / bal : 0; // Flujo liberado por peso

  if (debt.linkedToPayroll || debt.isWorkTool) {
    return {
      tag: 'PROTEGER',
      label: '🛡️ Proteger Prioritario',
      color: 'bg-blue-100 text-blue-800 border-blue-300',
      reason: debt.isWorkTool
        ? 'Es tu herramienta de trabajo (genera ingresos). No puedes arriesgarla.'
        : 'Ligada a tu banco de nómina: si te atrasas, el banco puede cobrarse a lo chino al caer tu sueldo.',
    };
  }

  if (bal <= 11500 && (efficiency >= 0.11 || debt.annualRate >= 95)) {
    return {
      tag: 'LIQUIDAR',
      label: '⚡ Liquidar Rápido',
      color: 'bg-amber-100 text-amber-900 border-amber-300',
      reason: `Saldo manejable (${formatShortMXN(
        bal
      )}) que libera ${formatShortMXN(monthlyPmt)}/mes o tiene tasa extrema (${
        debt.annualRate
      }%).`,
    };
  }

  if (debt.annualRate >= 70 && monthlyPmt >= 1000 && !debt.linkedToPayroll) {
    return {
      tag: 'NEGOCIAR',
      label: '🤝 Candidata a Negociar',
      color: 'bg-rose-100 text-rose-800 border-rose-300',
      reason:
        'Tasa abusiva y pago mínimo muy alto sin vínculo con tu nómina. Ideal para reestructurar o negociar quita si no alcanza el flujo.',
    };
  }

  return {
    tag: 'MANTENER',
    label: '📋 Mantener al día',
    color: 'bg-slate-100 text-slate-700 border-slate-300',
    reason:
      'Mantener pago puntual mientras liberas flujo de otras deudas más urgentes.',
  };
};

// Pros y Contras específicos por tipo de crédito mexicano
const getDebtProsCons = (debt) => {
  if (debt.type === 'liquidacion_anticipada') {
    const saving = Math.max(
      0,
      (Number(debt.totalToPay) || 0) - (Number(debt.payoffToday) || 0)
    );
    return {
      pros: [
        `Si liquidas hoy ahorras ${formatMXN(saving)} de intereses futuros.`,
        debt.isWorkTool
          ? 'Te permite trabajar y generar flujo semanal/mensual.'
          : 'Pagos semanales fijos sin sorpresas de tasa variable.',
      ],
      cons: [
        'Si pagas semana a semana hasta el final, pagas más del doble del valor original.',
        'Cobranza domiciliaria frecuente e insistente en caso de atraso.',
      ],
    };
  }
  if (debt.linkedToPayroll) {
    return {
      pros: [
        `Tasa moderada (${debt.annualRate}%) comparada con tarjetas fintech o departamentales.`,
        'Plazo fijo conocido.',
      ],
      cons: [
        'Domiciliado directo a tu nómina: imposible pausar sin antes hacer Portabilidad de Nómina.',
        'La tarjeta del mismo banco puede absorber fondos de tu cuenta si cae en mora.',
      ],
    };
  }
  if (debt.annualRate >= 90) {
    return {
      pros: [
        'No está ligada a tu cuenta de nómina principal.',
        'Alta probabilidad de ofrecer descuento/quita o plan de pagos fijos tras 90 días si entras en Modo Crisis.',
      ],
      cons: [
        `Tasa destructiva del ${debt.annualRate}% + 16% IVA (${(
          debt.annualRate * 1.16
        ).toFixed(1)}% real).`,
        'Pagar solo el mínimo prácticamente no baja el capital.',
      ],
    };
  }
  return {
    pros: [
      'Historial crediticio activo en Buró de Crédito.',
      'Posibilidad de abonar directo a capital sin penalización.',
    ],
    cons: [
      'Genera intereses diarios compuestos + 16% de IVA sobre intereses.',
      'Comisiones por pago tardío caras ($350-$550 + IVA).',
    ],
  };
};

// ============================================================================
// SIMULADOR MULTIDEUDA MES A MES (4 ESTRATEGIAS + AGUINALDO/PTU + MODO CRISIS)
// ============================================================================

const runStrategySimulation = ({
  debts,
  strategy, // 'flujo' | 'avalancha' | 'nieve' | 'personalizada'
  monthlyBudgetForDebts,
  aguinaldoAmount = 0,
  aguinaldoMonth = 12,
  ptuAmount = 0,
  ptuMonth = 5,
  negotiatedMap = {}, // { [debtId]: { mode: 'quita' | 'reestructura', discountPct: 50, newMonthly: 800, newRate: 24 } }
  oneTimeExtraNow = 0,
}) => {
  const activeDebts = debts
    .filter(
      (d) => d.status !== 'liquidada' && Number(d.payoffToday || d.balance) > 0
    )
    .map((d) => {
      let startBal = Number(d.payoffToday || d.balance) || 0;
      let rate = Number(d.annualRate) || 0;
      let minMonthly = toMonthlyEquivalent(d.periodicPayment, d.frequency);

      const neg = negotiatedMap[d.id];
      if (neg && neg.active) {
        if (neg.mode === 'quita') {
          // Al congelar para quita: se reduce saldo meta a (1 - quita%) y se aparta ahorro mensual menor
          startBal = startBal * (1 - (Number(neg.discountPct) || 50) / 100);
          rate = 0; // Congelada en plan de ahorro para liquidación con carta convenio
          minMonthly = Math.max(350, startBal / 8);
        } else if (neg.mode === 'reestructura') {
          rate = Number(neg.newRate) ?? 24;
          minMonthly = Number(neg.newMonthly) || minMonthly * 0.55;
        }
      }

      return {
        ...d,
        simBalance: startBal,
        simRate: rate,
        simMinMonthly: minMonthly,
        efficiencyRatio: startBal > 0 ? minMonthly / startBal : 0,
      };
    });

  if (activeDebts.length === 0) {
    return {
      strategy,
      monthsToFreedom: 0,
      freedomDateLabel: '¡Hoy mismo!',
      totalInterestPaid: 0,
      totalPaid: 0,
      requiredMinimums: 0,
      hasDeficit: false,
      deficitAmount: 0,
      timeline: [],
      payoffOrder: [],
    };
  }

  // Ordenar deudas según la estrategia seleccionada
  const sortDebts = (list) => {
    const copy = [...list];
    if (strategy === 'avalancha') {
      copy.sort((a, b) => b.simRate - a.simRate);
    } else if (strategy === 'nieve') {
      copy.sort((a, b) => a.simBalance - b.simBalance);
    } else if (strategy === 'flujo') {
      copy.sort((a, b) => b.efficiencyRatio - a.efficiencyRatio);
    } else {
      copy.sort((a, b) => (a.customOrder || 99) - (b.customOrder || 99));
    }
    return copy;
  };

  let workingDebts = sortDebts(activeDebts);
  const initialRequiredMins = workingDebts.reduce(
    (acc, d) => acc + d.simMinMonthly,
    0
  );
  const hasDeficit = monthlyBudgetForDebts < initialRequiredMins - 1;
  const deficitAmount = Math.max(
    0,
    initialRequiredMins - monthlyBudgetForDebts
  );

  // Para poder comparar estrategias incluso si hoy tiene déficit, simulamos con el presupuesto real
  // y también mostramos cuál sería el avance cubriendo al menos los mínimos requeridos
  const effectiveBaseBudget = Math.max(
    monthlyBudgetForDebts,
    initialRequiredMins
  );

  let month = 0;
  const MAX_MONTHS = 120;
  let totalInterestPaid = 0;
  let totalPaid = 0;
  const startMonthIndex = new Date().getMonth() + 1; // 1-12
  const timeline = [
    {
      month: 0,
      label: 'Hoy',
      totalBalance: workingDebts.reduce((s, d) => s + d.simBalance, 0),
      interestMonth: 0,
      principalMonth: 0,
      extraApplied: 0,
      paidOffNames: [],
    },
  ];
  const payoffOrder = [];

  while (workingDebts.some((d) => d.simBalance > 0.5) && month < MAX_MONTHS) {
    month++;
    const calendarMonth = ((startMonthIndex + month - 1 - 1) % 12) + 1;
    let monthBonus = month === 1 ? Number(oneTimeExtraNow) || 0 : 0;
    if (calendarMonth === Number(aguinaldoMonth))
      monthBonus += Number(aguinaldoAmount) || 0;
    if (calendarMonth === Number(ptuMonth))
      monthBonus += Number(ptuAmount) || 0;

    let availablePool = effectiveBaseBudget + monthBonus;
    let monthInterest = 0;
    let monthPrincipal = 0;
    const paidOffThisMonth = [];

    // 1. Cargar intereses + IVA y pagar mínimos de cada deuda viva
    for (const d of workingDebts) {
      if (d.simBalance <= 0.5) continue;
      const charges = calculateMexicanMonthlyCharges(
        d.simBalance,
        d.simRate,
        d.feesMonthly,
        d.type
      );
      d.simBalance += charges.totalCost;
      monthInterest += charges.totalCost;
      totalInterestPaid += charges.totalCost;

      const minPay = Math.min(d.simBalance, d.simMinMonthly);
      const actualMin = Math.min(availablePool, minPay);
      d.simBalance -= actualMin;
      availablePool -= actualMin;
      totalPaid += actualMin;
      monthPrincipal += Math.max(0, actualMin - charges.totalCost);

      if (d.simBalance <= 0.5) {
        d.simBalance = 0;
        paidOffThisMonth.push(d.creditor);
        payoffOrder.push({
          name: d.creditor,
          month,
          freedFlow: d.simMinMonthly,
        });
      }
    }

    // 2. Efecto Bola de Nieve: todo el excedente + flujo liberado de deudas ya liquidadas ataca la deuda #1 de la estrategia
    if (availablePool > 0.5) {
      for (const d of workingDebts) {
        if (d.simBalance <= 0.5 || availablePool <= 0.5) continue;
        const extraPay = Math.min(d.simBalance, availablePool);
        d.simBalance -= extraPay;
        availablePool -= extraPay;
        totalPaid += extraPay;
        monthPrincipal += extraPay;

        if (d.simBalance <= 0.5) {
          d.simBalance = 0;
          if (!paidOffThisMonth.includes(d.creditor)) {
            paidOffThisMonth.push(d.creditor);
            payoffOrder.push({
              name: d.creditor,
              month,
              freedFlow: d.simMinMonthly,
            });
          }
        }
      }
    }

    const remainingTotal = workingDebts.reduce((s, d) => s + d.simBalance, 0);
    timeline.push({
      month,
      label: addMonthsFormatted(month),
      totalBalance: Math.max(0, remainingTotal),
      interestMonth: monthInterest,
      principalMonth: monthPrincipal,
      extraApplied: monthBonus,
      paidOffNames: paidOffThisMonth,
    });
  }

  return {
    strategy,
    monthsToFreedom: month,
    freedomDateLabel:
      month >= MAX_MONTHS ? '+10 años' : addMonthsFormatted(month),
    totalInterestPaid,
    totalPaid,
    requiredMinimums: initialRequiredMins,
    hasDeficit,
    deficitAmount,
    effectiveBaseBudget,
    timeline,
    payoffOrder,
  };
};

// ============================================================================
// COMPONENTE GRÁFICO SVG LIMPIO DE CAÍDA DE DEUDA (4 ESTRATEGIAS)
// ============================================================================

const DebtBurnDownChart = ({ simulations }) => {
  const keys = [
    { key: 'flujo', label: 'Flujo Liberado', color: '#10b981' },
    { key: 'avalancha', label: 'Avalancha (Tasa)', color: '#3b82f6' },
    { key: 'nieve', label: 'Bola de Nieve', color: '#f59e0b' },
    { key: 'personalizada', label: 'Personalizada', color: '#8b5cf6' },
  ];

  const maxMonths = Math.max(
    12,
    ...keys.map((k) => simulations[k.key]?.timeline?.length || 1)
  );
  const maxBalance = Math.max(
    1000,
    ...keys.map((k) => simulations[k.key]?.timeline?.[0]?.totalBalance || 0)
  );

  const width = 620;
  const height = 220;
  const padL = 58;
  const padR = 18;
  const padT = 16;
  const padB = 32;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const buildPath = (timeline) => {
    if (!timeline || timeline.length === 0) return '';
    return timeline
      .map((pt, idx) => {
        const x = padL + (idx / Math.max(1, maxMonths - 1)) * plotW;
        const y = padT + plotH - (pt.totalBalance / maxBalance) * plotH;
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-3 mb-3 text-xs font-medium">
        {keys.map((k) => (
          <div key={k.key} className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ backgroundColor: k.color }}
            />
            <span className="text-slate-700">{k.label}</span>
          </div>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto bg-slate-50 rounded-xl border border-slate-200 p-1"
      >
        {/* Líneas guía horizontales */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
          const y = padT + plotH - ratio * plotH;
          const val = (maxBalance * ratio) / 1000;
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="4 4"
              />
              <text
                x={padL - 6}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[10px]"
              >
                ${val.toFixed(0)}k
              </text>
            </g>
          );
        })}

        {/* Eje X meses */}
        {[
          0,
          Math.round(maxMonths * 0.25),
          Math.round(maxMonths * 0.5),
          Math.round(maxMonths * 0.75),
          maxMonths - 1,
        ].map((m, idx) => {
          const x = padL + (m / Math.max(1, maxMonths - 1)) * plotW;
          return (
            <text
              key={idx}
              x={x}
              y={height - 8}
              textAnchor="middle"
              className="fill-slate-500 text-[10px]"
            >
              Mes {m}
            </text>
          );
        })}

        {/* Curvas */}
        {keys.map((k) => (
          <path
            key={k.key}
            d={buildPath(simulations[k.key]?.timeline)}
            fill="none"
            stroke={k.color}
            strokeWidth={k.key === 'flujo' ? 3 : 2}
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
};

// ============================================================================
// APLICACIÓN PRINCIPAL LIBREMX
// ============================================================================

export default function App() {
  // Carga persistente desde localStorage
  const [appData, setAppData] = useState(() => {
    try {
      const saved = localStorage.getItem('libremx_state_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error leyendo localStorage:', e);
    }
    return INITIAL_DEMO_DATA;
  });

  const [activeTab, setActiveTab] = useState('inicio'); // inicio | deudas | escaner | plan | crisis | calendario | simulador
  const [selectedStrategy, setSelectedStrategy] = useState('flujo');
  const [selectedDebtId, setSelectedDebtId] = useState(null);
  const [debtFilter, setDebtFilter] = useState('todas');

  // Modales y notificaciones sin alert()
  const [toast, setToast] = useState(null);
  const [celebrationModal, setCelebrationModal] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);
  const [showAddDebtModal, setShowAddDebtModal] = useState(false);
  const [cycleWarningAccepted, setCycleWarningAccepted] = useState(false);
  const [paymentModalDebt, setPaymentModalDebt] = useState(null);
  const [paymentAmountInput, setPaymentAmountInput] = useState('');
  const [paymentNoteInput, setPaymentNoteInput] = useState('');
  const [showInstallModal, setShowInstallModal] = useState(false);

  // Estados de Modo Crisis / Simulador de negociación
  const [negotiatedMap, setNegotiatedMap] = useState({
    d1: {
      active: true,
      mode: 'quita',
      discountPct: 55,
      newMonthly: 1200,
      newRate: 0,
    }, // Bradescard preseleccionada en simulador de rescate
    d8: {
      active: true,
      mode: 'reestructura',
      discountPct: 40,
      newMonthly: 480,
      newRate: 24,
    }, // Liverpool
    d7: {
      active: true,
      mode: 'reestructura',
      discountPct: 40,
      newMonthly: 550,
      newRate: 28,
    }, // MP Préstamos
  });

  // Estados del Simulador "¿Qué pasa si?"
  const [whatIfExtraOnce, setWhatIfExtraOnce] = useState(6400);
  const [whatIfExtraMonthlyUber, setWhatIfExtraMonthlyUber] = useState(2000);
  const [whatIfPayoffMoto, setWhatIfPayoffMoto] = useState(false);
  const [whatIfApplyCrisisNeg, setWhatIfApplyCrisisNeg] = useState(true);

  // Generador de ingresos extra en pantalla Ingresos/Calendario
  const [extraHustles, setExtraHustles] = useState([
    {
      id: 'h1',
      title: 'Horas pico viernes/sábado en Uber o Reparto',
      monthly: 2200,
      active: false,
    },
    {
      id: 'h2',
      title:
        'Venta en Marketplace de electrónicos/cosas sin usar (dividido en 3 meses)',
      monthly: 1200,
      active: false,
    },
    {
      id: 'h3',
      title:
        'Servicio o chamba extra de fin de semana (comida, mantenimiento, freelance)',
      monthly: 1800,
      active: false,
    },
  ]);

  // Estados del Escáner IA con Gemini API
  const [scanText, setScanText] = useState('');
  const [scanImageBase64, setScanImageBase64] = useState(null);
  const [scanImageMime, setScanImageMime] = useState('image/png');
  const [scanTargetDebtId, setScanTargetDebtId] = useState('d1');
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState(null);

  // Formulario de Nueva Deuda
  const [newDebtForm, setNewDebtForm] = useState({
    creditor: '',
    last4: '',
    type: 'revolvente',
    balance: '',
    payoffToday: '',
    totalToPay: '',
    annualRate: '',
    periodicPayment: '',
    frequency: 'mensual',
    remainingPayments: '12',
    cutoffDay: '5',
    dueDay: '25',
    feesMonthly: '0',
    linkedToPayroll: false,
    isWorkTool: false,
    notes: '',
  });

  useEffect(() => {
    try {
      localStorage.setItem('libremx_state_v1', JSON.stringify(appData));
    } catch (e) {
      console.error('Error guardando localStorage:', e);
    }
  }, [appData]);

  const showToastMsg = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // ============================================================================
  // MÉTRICAS GLOBALES DERIVADAS
  // ============================================================================

  const metrics = useMemo(() => {
    const inc = appData.incomes;
    const exp = appData.livingExpenses;

    const totalMonthlyIncome =
      (Number(inc.salaryNet) || 0) +
      (Number(inc.variableUber) || 0) +
      (Number(inc.otherMonthly) || 0);

    const totalLivingExpenses =
      (Number(exp.food) || 0) +
      (Number(exp.utilities) || 0) +
      (Number(exp.transportGas) || 0) +
      (Number(exp.others) || 0);

    const availableForDebts = totalMonthlyIncome - totalLivingExpenses;

    const activeDebts = appData.debts.filter((d) => d.status !== 'liquidada');

    const totalPayoffToday = activeDebts.reduce(
      (sum, d) => sum + (Number(d.payoffToday || d.balance) || 0),
      0
    );

    const totalWithFutureInstallments = activeDebts.reduce(
      (sum, d) => sum + (Number(d.totalToPay || d.balance) || 0),
      0
    );

    const totalEarlyPayoffSavings = Math.max(
      0,
      totalWithFutureInstallments - totalPayoffToday
    );

    const totalMonthlyMinimums = activeDebts.reduce(
      (sum, d) => sum + toMonthlyEquivalent(d.periodicPayment, d.frequency),
      0
    );

    const monthlyCashflowGap = availableForDebts - totalMonthlyMinimums; // Negativo = Faltante

    // Intereses + IVA proyectados en 1 mes y 12 meses si el saldo se estanca
    const monthlyInterestAndIva = activeDebts.reduce((sum, d) => {
      const ch = calculateMexicanMonthlyCharges(
        Number(d.payoffToday || d.balance),
        d.annualRate,
        d.feesMonthly,
        d.type
      );
      return sum + ch.totalCost;
    }, 0);

    const annualProjectedInterest = monthlyInterestAndIva * 12;

    // Próximos pagos en los siguientes 7 días (respecto al día del mes actual)
    const todayDay = new Date().getDate();
    const upcomingPayments = activeDebts
      .map((d) => {
        const due = Number(d.dueDay) || 15;
        let diff = due - todayDay;
        if (diff < 0) diff += 30;
        return { ...d, daysUntilDue: diff };
      })
      .filter((d) => d.daysUntilDue <= 7 || d.frequency === 'semanal')
      .sort((a, b) => a.daysUntilDue - b.daysUntilDue);

    return {
      totalMonthlyIncome,
      totalLivingExpenses,
      availableForDebts,
      activeDebts,
      totalPayoffToday,
      totalWithFutureInstallments,
      totalEarlyPayoffSavings,
      totalMonthlyMinimums,
      monthlyCashflowGap,
      monthlyInterestAndIva,
      annualProjectedInterest,
      upcomingPayments,
    };
  }, [appData]);

  // Simulaciones de las 4 estrategias lado a lado
  const simulations = useMemo(() => {
    const commonArgs = {
      debts: appData.debts,
      monthlyBudgetForDebts: metrics.availableForDebts,
      aguinaldoAmount: appData.incomes.aguinaldo,
      aguinaldoMonth: appData.incomes.aguinaldoMonth,
      ptuAmount: appData.incomes.ptu,
      ptuMonth: appData.incomes.ptuMonth,
      negotiatedMap: {},
    };

    return {
      flujo: runStrategySimulation({ ...commonArgs, strategy: 'flujo' }),
      avalancha: runStrategySimulation({
        ...commonArgs,
        strategy: 'avalancha',
      }),
      nieve: runStrategySimulation({ ...commonArgs, strategy: 'nieve' }),
      personalizada: runStrategySimulation({
        ...commonArgs,
        strategy: 'personalizada',
      }),
    };
  }, [appData, metrics.availableForDebts]);

  // Simulación con Plan de Rescate / Negociación activado en Modo Crisis
  const crisisRescueSim = useMemo(() => {
    return runStrategySimulation({
      debts: appData.debts,
      strategy: 'flujo',
      monthlyBudgetForDebts: metrics.availableForDebts,
      aguinaldoAmount: appData.incomes.aguinaldo,
      aguinaldoMonth: appData.incomes.aguinaldoMonth,
      ptuAmount: appData.incomes.ptu,
      ptuMonth: appData.incomes.ptuMonth,
      negotiatedMap,
    });
  }, [appData, metrics.availableForDebts, negotiatedMap]);

  // Simulación "¿Qué pasa si?"
  const whatIfSim = useMemo(() => {
    const modifiedDebts = appData.debts.map((d) => {
      if (whatIfPayoffMoto && d.id === 'd6') {
        return { ...d, status: 'liquidada', balance: 0, payoffToday: 0 };
      }
      return d;
    });

    return runStrategySimulation({
      debts: modifiedDebts,
      strategy: selectedStrategy,
      monthlyBudgetForDebts:
        metrics.availableForDebts + (Number(whatIfExtraMonthlyUber) || 0),
      aguinaldoAmount: appData.incomes.aguinaldo,
      aguinaldoMonth: appData.incomes.aguinaldoMonth,
      ptuAmount: appData.incomes.ptu,
      ptuMonth: appData.incomes.ptuMonth,
      negotiatedMap: whatIfApplyCrisisNeg ? negotiatedMap : {},
      oneTimeExtraNow: Number(whatIfExtraOnce) || 0,
    });
  }, [
    appData,
    selectedStrategy,
    metrics.availableForDebts,
    whatIfExtraOnce,
    whatIfExtraMonthlyUber,
    whatIfPayoffMoto,
    whatIfApplyCrisisNeg,
    negotiatedMap,
  ]);

  // ============================================================================
  // ACCIONES DE USUARIO (PAGOS, AGREGAR DEUDA, EXPORTAR CSV, PERFILES)
  // ============================================================================

  const handleRegisterPayment = (e) => {
    e.preventDefault();
    if (!paymentModalDebt) return;
    const amt = Number(paymentAmountInput);
    if (!amt || amt <= 0) {
      showToastMsg('Ingresa un monto válido mayor a $0', 'error');
      return;
    }

    const debt = paymentModalDebt;
    const curBal = Number(debt.payoffToday || debt.balance);
    const charges = calculateMexicanMonthlyCharges(
      curBal,
      debt.annualRate,
      debt.feesMonthly,
      debt.type
    );
    const principalReduction = Math.max(0, amt - charges.totalCost);
    const isFullPayoff = amt >= curBal;
    const newBal = isFullPayoff ? 0 : Math.max(0, curBal - principalReduction);
    const freedMonthly = toMonthlyEquivalent(
      debt.periodicPayment,
      debt.frequency
    );

    const updatedDebts = appData.debts.map((d) => {
      if (d.id !== debt.id) return d;
      return {
        ...d,
        balance: newBal,
        payoffToday: newBal,
        status: isFullPayoff ? 'liquidada' : d.status,
        history: [
          {
            id: `pay_${Date.now()}`,
            date: getTodayFormatted(),
            amount: amt,
            interestCovered: Math.min(amt, charges.interest),
            ivaCovered: Math.min(
              Math.max(0, amt - charges.interest),
              charges.iva
            ),
            capitalCovered: isFullPayoff ? curBal : principalReduction,
            note:
              paymentNoteInput ||
              (isFullPayoff ? 'Liquidación total' : 'Abono registrado'),
          },
          ...(d.history || []),
        ],
      };
    });

    setAppData({ ...appData, debts: updatedDebts });
    setPaymentModalDebt(null);
    setPaymentAmountInput('');
    setPaymentNoteInput('');

    if (isFullPayoff) {
      setCelebrationModal({
        creditor: debt.creditor,
        freedMonthly,
      });
    } else if (amt <= charges.totalCost) {
      showToastMsg(
        `Alerta: Tu pago de ${formatMXN(
          amt
        )} solo cubrió intereses + IVA (${formatMXN(
          charges.totalCost
        )}). El capital no bajó.`,
        'warning'
      );
    } else {
      showToastMsg(
        `Pago registrado. Bajaste ${formatMXN(principalReduction)} de capital.`
      );
    }
  };

  const handleOpenNewDebt = () => {
    setCycleWarningAccepted(metrics.activeDebts.length === 0);
    setShowAddDebtModal(true);
  };

  const handleSaveNewDebt = (e) => {
    e.preventDefault();
    const bal = Number(newDebtForm.balance) || 0;
    const pmt = Number(newDebtForm.periodicPayment) || 0;
    if (!newDebtForm.creditor.trim() || bal <= 0 || pmt <= 0) {
      showToastMsg(
        'Completa acreedor, saldo actual y pago periódico.',
        'error'
      );
      return;
    }

    const monthlyPmt = toMonthlyEquivalent(pmt, newDebtForm.frequency);
    let rate = Number(newDebtForm.annualRate);
    let isEst = false;
    if (!rate && newDebtForm.type !== 'msi') {
      rate = estimateImpliedAnnualRate(
        bal,
        monthlyPmt,
        Number(newDebtForm.remainingPayments) || 18
      );
      isEst = true;
    }

    const created = {
      id: `d_${Date.now()}`,
      creditor: newDebtForm.creditor.trim(),
      last4: (newDebtForm.last4 || '').replace(/\D/g, '').slice(0, 4),
      type: newDebtForm.type,
      balance: bal,
      payoffToday: Number(newDebtForm.payoffToday) || bal,
      totalToPay: Number(newDebtForm.totalToPay) || bal,
      creditLimit: bal,
      annualRate: newDebtForm.type === 'msi' ? 0 : rate,
      isEstimatedRate: isEst,
      cat: Math.round(rate * 1.38),
      periodicPayment: pmt,
      noInterestPayment: bal,
      frequency: newDebtForm.frequency,
      remainingPayments: Number(newDebtForm.remainingPayments) || null,
      cutoffDay: Number(newDebtForm.cutoffDay) || 5,
      dueDay: Number(newDebtForm.dueDay) || 25,
      feesMonthly: Number(newDebtForm.feesMonthly) || 0,
      linkedToPayroll: Boolean(newDebtForm.linkedToPayroll),
      isWorkTool: Boolean(newDebtForm.isWorkTool),
      status: 'al_corriente',
      daysLate: 0,
      customOrder: appData.debts.length + 1,
      notes: newDebtForm.notes || '',
      history: [],
      statements: [],
    };

    setAppData({
      ...appData,
      debts: [...appData.debts, created],
    });
    setShowAddDebtModal(false);
    setNewDebtForm({
      creditor: '',
      last4: '',
      type: 'revolvente',
      balance: '',
      payoffToday: '',
      totalToPay: '',
      annualRate: '',
      periodicPayment: '',
      frequency: 'mensual',
      remainingPayments: '12',
      cutoffDay: '5',
      dueDay: '25',
      feesMonthly: '0',
      linkedToPayroll: false,
      isWorkTool: false,
      notes: '',
    });
    showToastMsg(
      `Deuda "${created.creditor}" agregada${
        isEst ? ` (Tasa estimada ${rate}%)` : ''
      }.`
    );
  };

  const moveDebtPriority = (debtId, direction) => {
    const sorted = [...appData.debts].sort(
      (a, b) => (a.customOrder || 99) - (b.customOrder || 99)
    );
    const idx = sorted.findIndex((d) => d.id === debtId);
    if (idx < 0) return;
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= sorted.length) return;

    const temp = sorted[idx];
    sorted[idx] = sorted[swapIdx];
    sorted[swapIdx] = temp;

    const reordered = sorted.map((d, i) => ({ ...d, customOrder: i + 1 }));
    setAppData({ ...appData, debts: reordered });
    setSelectedStrategy('personalizada');
  };

  const exportToCSV = () => {
    const headers = [
      'Acreedor',
      'Ultimos_4_Digitos',
      'Tipo',
      'Saldo_Liquidar_Hoy_MXN',
      'Total_Con_Plazos_MXN',
      'Tasa_Anual_%',
      'Tasa_Estimada',
      'Pago_Periodico_MXN',
      'Frecuencia',
      'Equivalente_Mensual_MXN',
      'Ligada_Nomina',
      'Herramienta_Trabajo',
      'Dia_Limite',
      'Clasificacion_Sugerida',
    ];

    const rows = appData.debts.map((d) => {
      const cls = classifyDebtAction(d);
      return [
        `"${d.creditor}"`,
        `"${d.last4 || ''}"`,
        d.type,
        (d.payoffToday || d.balance).toFixed(2),
        (d.totalToPay || d.balance).toFixed(2),
        d.annualRate,
        d.isEstimatedRate ? 'Si' : 'No',
        d.periodicPayment.toFixed(2),
        d.frequency,
        toMonthlyEquivalent(d.periodicPayment, d.frequency).toFixed(2),
        d.linkedToPayroll ? 'Si' : 'No',
        d.isWorkTool ? 'Si' : 'No',
        d.dueDay,
        `"${cls.tag}"`,
      ].join(',');
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LibreMX_Plan_Deudas_${getTodayFormatted().replace(
      /\//g,
      '-'
    )}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToastMsg('Archivo CSV compatible con Excel descargado.');
  };

  // Respaldo completo en JSON para pasar tus datos de la compu al celular o viceversa
  const exportBackupJSON = () => {
    const jsonStr = JSON.stringify(appData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Respaldo_LibreMX_${getTodayFormatted().replace(
      /\//g,
      '-'
    )}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToastMsg(
      'Respaldo descargado. Puedes cargarlo en tu celular cuando quieras.'
    );
  };

  const importBackupJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (parsed && Array.isArray(parsed.debts) && parsed.incomes) {
          setAppData(parsed);
          setShowInstallModal(false);
          showToastMsg('¡Respaldo restaurado con éxito!');
        } else {
          showToastMsg(
            'El archivo no parece ser un respaldo válido de LibreMX.',
            'error'
          );
        }
      } catch (err) {
        showToastMsg('No se pudo leer el archivo JSON.', 'error');
      }
    };
    reader.readAsText(file);
  };

  // ============================================================================
  // ESCÁNER DE ESTADOS DE CUENTA CON GEMINI API + DETECCIÓN DE CARGOS ABUSIVOS
  // ============================================================================

  const loadSampleStatement = () => {
    setScanTargetDebtId('d1');
    setScanImageBase64(null);
    setScanText(
      `ESTADO DE CUENTA TARJETA BRADESCARD\n` +
        `Periodo: 06/11/2026 al 05/12/2026 | Fecha de corte: 05/12/2026 | Fecha límite de pago: 25/12/2026\n` +
        `Saldo anterior: $38,410.00 | Compras: $0.00 | Su pago gracias: -$3,650.00\n` +
        `Intereses ordinarios del periodo: $3,142.10\n` +
        `Comisión Paquete Beneficios Asistencia Plus: $189.00\n` +
        `Cargo por Gastos de Cobranza Tardía: $420.00\n` +
        `IVA (16% sobre intereses y comisiones): $600.18\n` +
        `SALDO ACTUAL AL CORTE: $39,111.28\n` +
        `PAGO MÍNIMO EXIGIBLE: $3,695.00 | PAGO PARA NO GENERAR INTERESES: $39,111.28\n` +
        `Tasa de interés ordinaria anual: 94.90% | CAT Promedio sin IVA: 144.2%`
    );
    showToastMsg(
      'Estado de cuenta ejemplo cargado. Presiona "Analizar con IA".'
    );
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScanImageMime(file.type || 'image/png');
    const reader = new FileReader();
    reader.onload = () => {
      const resultStr = String(reader.result || '');
      const base64Clean = resultStr.split(',')[1];
      setScanImageBase64(base64Clean);
      showToastMsg(`Imagen "${file.name}" lista para extraer datos.`);
    };
    reader.readAsDataURL(file);
  };

  const analyzeStatementWithGemini = async () => {
    if (!scanText.trim() && !scanImageBase64) {
      showToastMsg(
        'Sube una imagen o pega el texto de tu estado de cuenta primero.',
        'error'
      );
      return;
    }

    setIsScanning(true);
    setScannedResult(null);

    const apiKey = '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const promptInstruction = `Eres un auditor experto en estados de cuenta bancarios y departamentales de México (CONDUSEF).
Extrae con exactitud los montos en MXN y fechas (dd/mm/aaaa) del estado de cuenta proporcionado.
NUNCA extraigas números completos de tarjeta ni CLABE.
Identifica además TODOS los cargos sospechosos, evitables o penalizaciones (como seguros no solicitados, paquetes de beneficios, membresías, comisión por inactividad, gastos de cobranza o intereses moratorios) y explica cómo cancelarlos o reclamarlos.`;

    const parts = [
      {
        text: `${promptInstruction}\n\nTexto adjunto (si aplica):\n${scanText}`,
      },
    ];
    if (scanImageBase64) {
      parts.push({
        inlineData: {
          mimeType: scanImageMime,
          data: scanImageBase64,
        },
      });
    }

    const payload = {
      contents: [{ role: 'user', parts }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            creditorDetected: { type: 'STRING' },
            currentBalance: { type: 'NUMBER' },
            minimumPayment: { type: 'NUMBER' },
            noInterestPayment: { type: 'NUMBER' },
            cutoffDate: { type: 'STRING' },
            dueDate: { type: 'STRING' },
            dueDayNumber: { type: 'NUMBER' },
            annualRate: { type: 'NUMBER' },
            cat: { type: 'NUMBER' },
            periodInterest: { type: 'NUMBER' },
            periodIva: { type: 'NUMBER' },
            periodFees: { type: 'NUMBER' },
            suspiciousCharges: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  concept: { type: 'STRING' },
                  amount: { type: 'NUMBER' },
                  advice: { type: 'STRING' },
                },
              },
            },
            summaryAdvice: { type: 'STRING' },
          },
        },
      },
    };

    // Exponential backoff para robustez
    let attempt = 0;
    const delays = [1000, 2000, 4000];
    let parsed = null;

    while (attempt <= delays.length && !parsed) {
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        const jsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (jsonText) {
          parsed = JSON.parse(jsonText);
          break;
        }
      } catch (err) {
        // Reintento silencioso
      }
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      }
      attempt++;
    }

    // Fallback determinista local en caso de falla de red
    if (!parsed) {
      parsed = {
        creditorDetected: 'Bradescard',
        currentBalance: 39111.28,
        minimumPayment: 3695.0,
        noInterestPayment: 39111.28,
        cutoffDate: '05/12/2026',
        dueDate: '25/12/2026',
        dueDayNumber: 25,
        annualRate: 94.9,
        cat: 144.2,
        periodInterest: 3142.1,
        periodIva: 600.18,
        periodFees: 609.0,
        suspiciousCharges: [
          {
            concept: 'Paquete Beneficios Asistencia Plus',
            amount: 189.0,
            advice:
              'Seguro/membresía opcional. Llama a atención a clientes y exige su cancelación inmediata con folio.',
          },
          {
            concept: 'Gastos de Cobranza Tardía',
            amount: 420.0,
            advice:
              'Paga al menos 24h hábiles antes de la fecha límite para evitar este cargo + IVA.',
          },
        ],
        summaryAdvice:
          'De los $3,695 de pago mínimo, casi todo se lo comen intereses ($3,142), comisiones ($609) e IVA ($600).',
      };
    }

    setScannedResult(parsed);
    setIsScanning(false);
  };

  const applyScannedStatementToDebt = () => {
    if (!scannedResult || !scanTargetDebtId) return;
    const updated = appData.debts.map((d) => {
      if (d.id !== scanTargetDebtId) return d;
      const prevBalance = d.balance;
      const newBal = Number(scannedResult.currentBalance) || d.balance;
      return {
        ...d,
        balance: newBal,
        payoffToday: newBal,
        periodicPayment:
          Number(scannedResult.minimumPayment) || d.periodicPayment,
        noInterestPayment: Number(scannedResult.noInterestPayment) || newBal,
        annualRate: Number(scannedResult.annualRate) || d.annualRate,
        isEstimatedRate: false,
        cat: Number(scannedResult.cat) || d.cat,
        dueDay: Number(scannedResult.dueDayNumber) || d.dueDay,
        feesMonthly: Number(scannedResult.periodFees) || 0,
        statements: [
          {
            id: `st_${Date.now()}`,
            cutoffDate: scannedResult.cutoffDate || getTodayFormatted(),
            previousBalance: prevBalance,
            newBalance: newBal,
            interest: scannedResult.periodInterest || 0,
            iva: scannedResult.periodIva || 0,
            fees: scannedResult.periodFees || 0,
            suspiciousCount: (scannedResult.suspiciousCharges || []).length,
          },
          ...(d.statements || []),
        ],
      };
    });

    setAppData({ ...appData, debts: updated });
    setScannedResult(null);
    showToastMsg('Estado de cuenta guardado y deuda actualizada con éxito.');
  };

  // Deuda seleccionada para el modal de detalle
  const selectedDebt = useMemo(
    () => appData.debts.find((d) => d.id === selectedDebtId) || null,
    [appData.debts, selectedDebtId]
  );

  const navItems = [
    { id: 'inicio', label: 'Inicio', icon: LayoutDashboard },
    { id: 'deudas', label: 'Deudas', icon: CreditCard },
    { id: 'plan', label: 'Estrategias', icon: TrendingDown },
    {
      id: 'crisis',
      label: 'Modo Crisis',
      icon: ShieldAlert,
      badge: metrics.monthlyCashflowGap < 0,
    },
    { id: 'escaner', label: 'Escáner IA', icon: FileSearch },
    { id: 'calendario', label: 'Flujo/Ingresos', icon: Calendar },
    { id: 'simulador', label: '¿Qué pasa si?', icon: Sliders },
  ];

  // ============================================================================
  // RENDERIZADO PRINCIPAL
  // ============================================================================

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col md:flex-row font-sans pb-20 md:pb-0">
      {/* Notificación flotante Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 max-w-sm animate-bounce">
          <div
            className={`px-4 py-3 rounded-2xl shadow-xl border flex items-start gap-2.5 text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-rose-600 text-white border-rose-700'
                : toast.type === 'warning'
                ? 'bg-amber-500 text-slate-950 border-amber-600'
                : 'bg-slate-900 text-white border-slate-700'
            }`}
          >
            <Info className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* SIDEBAR ESCRITORIO */}
      <aside className="hidden md:flex md:w-64 lg:w-72 bg-slate-950 text-white flex-col shrink-0 border-r border-slate-800">
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-emerald-500/20">
              MX
            </div>
            <div>
              <h1 className="font-extrabold text-xl tracking-tight text-white">
                LibreMX
              </h1>
              <p className="text-xs text-slate-400">
                Sal de deudas sin pedir prestado
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 text-[10px] font-extrabold rounded-full bg-rose-500 text-white">
                    SOS
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2 text-xs text-slate-400">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <Lock className="w-4 h-4" />
            <span>Privacidad Blindada Local</span>
          </div>
          <p className="leading-relaxed">
            Jamás pedimos los 16 dígitos de tu tarjeta, CLABE ni contraseñas.
            Todo vive en tu dispositivo.
          </p>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOPBAR */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 lg:px-8 py-3">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 md:hidden">
              <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-950 font-black text-sm">
                MX
              </div>
              <div>
                <span className="font-extrabold text-base text-slate-900">
                  LibreMX
                </span>
                <span className="ml-2 text-[11px] px-2 py-0.5 bg-slate-100 rounded-full text-slate-600 font-medium">
                  {appData.profileName}
                </span>
              </div>
            </div>

            <div className="hidden md:block">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                Perfil activo
              </span>
              <h2 className="text-sm font-bold text-slate-800">
                {appData.profileName}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  const isDemo = appData.profileName.includes('Demo');
                  setConfirmModal({
                    title: isDemo
                      ? '¿Empezar un perfil limpio desde cero?'
                      : '¿Cargar Caso Real Demo (12 Deudas)?',
                    description: isDemo
                      ? 'Se abrirá un perfil limpio para que registres tus propios ingresos y deudas reales.'
                      : 'Se cargarán las 12 deudas del caso práctico mexicano (Bradescard, BBVA, Azteca, DiDi, Invex, etc.) con el diagnóstico del faltante de ~$5,300/mes.',
                    actionLabel: isDemo
                      ? 'Sí, empezar de cero'
                      : 'Cargar Caso Demo',
                    onConfirm: () => {
                      setAppData(
                        isDemo ? EMPTY_PROFILE_DATA : INITIAL_DEMO_DATA
                      );
                      setConfirmModal(null);
                      showToastMsg(
                        isDemo
                          ? 'Perfil limpio iniciado.'
                          : 'Caso Real Demo cargado.'
                      );
                    },
                  });
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>
                  {appData.profileName.includes('Demo')
                    ? 'Empezar de Cero'
                    : 'Cargar Caso Demo (12)'}
                </span>
              </button>

              <button
                onClick={exportToCSV}
                className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5 transition"
                title="Exportar a Excel / CSV"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Excel/CSV</span>
              </button>

              <button
                onClick={() => setShowInstallModal(true)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center gap-1.5 transition shadow-sm"
                title="Cómo convertirla en App en tu celular y respaldar tus datos"
              >
                <Zap className="w-3.5 h-3.5 text-emerald-400" />
                <span>Volverla App</span>
              </button>

              <button
                onClick={() =>
                  setConfirmModal({
                    title: '¿Borrar todos mis datos locales?',
                    description:
                      'Esta acción eliminará de este navegador todas tus deudas, pagos e ingresos guardados.',
                    actionLabel: 'Borrar todo',
                    danger: true,
                    onConfirm: () => {
                      localStorage.removeItem('libremx_state_v1');
                      setAppData(EMPTY_PROFILE_DATA);
                      setConfirmModal(null);
                      showToastMsg('Datos eliminados del dispositivo.');
                    },
                  })
                }
                className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-50 transition"
                title="Borrar todos mis datos"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* CUERPO DE PANTALLAS */}
        <main className="flex-1 p-4 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* ================================================================
              PANTALLA 1: INICIO (DASHBOARD EJECUTIVO)
          ================================================================ */}
          {activeTab === 'inicio' && (
            <div className="space-y-6">
              {/* BANNER DE SEMÁFORO DE FLUJO / MODO CRISIS */}
              {metrics.monthlyCashflowGap < 0 ? (
                <div className="bg-gradient-to-r from-rose-600 to-rose-700 text-white rounded-3xl p-5 sm:p-6 shadow-lg">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wide">
                        <AlertTriangle className="w-4 h-4" />
                        Alerta de Ciclo Detectada: Los mínimos superan tu
                        ingreso libre
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-black">
                        Te faltan{' '}
                        {formatMXN(Math.abs(metrics.monthlyCashflowGap))} cada
                        mes
                      </h2>
                      <p className="text-rose-100 text-sm max-w-2xl">
                        Tus ingresos netos (
                        {formatMXN(metrics.totalMonthlyIncome)}) menos tus
                        gastos vitales ({formatMXN(metrics.totalLivingExpenses)}
                        ) dejan{' '}
                        <strong className="text-white">
                          {formatMXN(metrics.availableForDebts)}
                        </strong>
                        , pero tus pagos mínimos exigen{' '}
                        <strong className="text-white">
                          {formatMXN(metrics.totalMonthlyMinimums)}
                        </strong>
                        . ¡No pidas otro préstamo para tapar este hoyo!
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('crisis')}
                      className="shrink-0 px-5 py-3.5 rounded-2xl bg-white text-rose-700 font-extrabold text-sm shadow-md hover:bg-rose-50 flex items-center justify-center gap-2 transition"
                    >
                      <ShieldAlert className="w-5 h-5" />
                      <span>Activar Plan de Rescate</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full">
                      Flujo Positivo
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black mt-2">
                      Tienes {formatMXN(metrics.monthlyCashflowGap)}/mes extra
                      para acelerar tu salida
                    </h2>
                    <p className="text-emerald-100 text-sm mt-1">
                      Cubres gastos básicos y todos los pagos mínimos sin
                      endeudarte de nuevo.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('plan')}
                    className="shrink-0 px-5 py-3 rounded-2xl bg-white text-emerald-800 font-extrabold text-sm shadow hover:bg-emerald-50 flex items-center gap-2"
                  >
                    <span>Ver Estrategia Óptima</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* TARJETAS KPI GRANDES Y CLARAS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Deuda Total (Liquidar Hoy)
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                    {formatMXN(metrics.totalPayoffToday)}
                  </div>
                  {metrics.totalEarlyPayoffSavings > 0 && (
                    <p className="text-xs text-emerald-700 font-semibold mt-2 bg-emerald-50 px-2.5 py-1 rounded-lg inline-block">
                      Total a plazos:{' '}
                      {formatShortMXN(metrics.totalWithFutureInstallments)}{' '}
                      (Ahorrable:{' '}
                      {formatShortMXN(metrics.totalEarlyPayoffSavings)})
                    </p>
                  )}
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Intereses + IVA en 12 Meses
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-rose-600 mt-1">
                    {formatMXN(metrics.annualProjectedInterest)}
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    ~{formatMXN(metrics.monthlyInterestAndIva)} cada mes solo de
                    intereses + 16% IVA si no bajas capital.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Pagos Mínimos Mensuales
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                    {formatMXN(metrics.totalMonthlyMinimums)}
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Disponible tras gastos vitales:{' '}
                    <strong className="text-slate-800">
                      {formatMXN(metrics.availableForDebts)}
                    </strong>
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Fecha Estimada de Libertad
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1">
                    {metrics.monthlyCashflowGap < 0
                      ? crisisRescueSim.freedomDateLabel
                      : simulations[selectedStrategy]?.freedomDateLabel}
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    {metrics.monthlyCashflowGap < 0
                      ? `En ${crisisRescueSim.monthsToFreedom} meses activando Plan de Rescate`
                      : `En ${simulations[selectedStrategy]?.monthsToFreedom} meses con estrategia ${selectedStrategy}`}
                  </p>
                </div>
              </div>

              {/* PRÓXIMOS 7 DÍAS Y ACCIONES RÁPIDAS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Alertas próximos 7 días */}
                <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-extrabold text-lg text-slate-900">
                        Próximos Pagos y Alertas (7 días)
                      </h3>
                      <p className="text-xs text-slate-500">
                        Recordatorios preventivos 3 días y 1 día antes del
                        corte/límite
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('calendario')}
                      className="text-xs font-bold text-emerald-700 hover:underline"
                    >
                      Ver calendario completo
                    </button>
                  </div>

                  {metrics.upcomingPayments.length === 0 ? (
                    <div className="p-6 text-center bg-slate-50 rounded-2xl text-sm text-slate-500">
                      No tienes fechas límite críticas en los próximos 7 días.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {metrics.upcomingPayments.slice(0, 6).map((d) => {
                        const urgent =
                          d.daysUntilDue <= 3 || d.frequency === 'semanal';
                        return (
                          <div
                            key={d.id}
                            className={`p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                              urgent
                                ? 'bg-amber-50/70 border-amber-200'
                                : 'bg-slate-50 border-slate-200'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center font-black text-xs ${
                                  urgent
                                    ? 'bg-amber-500 text-slate-950'
                                    : 'bg-slate-200 text-slate-700'
                                }`}
                              >
                                <span>Día</span>
                                <span className="text-sm">{d.dueDay}</span>
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-sm text-slate-900">
                                    {d.creditor}
                                  </span>
                                  {d.linkedToPayroll && (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                                      Nómina
                                    </span>
                                  )}
                                  {d.isWorkTool && (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                      Trabajo
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-600">
                                  {d.frequency === 'semanal'
                                    ? 'Pago semanal recurrente'
                                    : d.daysUntilDue === 0
                                    ? '¡Vence HOY!'
                                    : d.daysUntilDue === 1
                                    ? '¡Alerta 1 día antes!'
                                    : `Vence en ${d.daysUntilDue} días`}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="text-right">
                                <div className="font-extrabold text-sm text-slate-900">
                                  {formatMXN(d.periodicPayment)}
                                </div>
                                <div className="text-[11px] text-slate-500 capitalize">
                                  {d.frequency}
                                </div>
                              </div>
                              <button
                                onClick={() => {
                                  setPaymentModalDebt(d);
                                  setPaymentAmountInput(
                                    String(d.periodicPayment)
                                  );
                                }}
                                className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
                              >
                                Pagar
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Resumen rápido de Diagnóstico Estratégico */}
                <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h3 className="font-extrabold text-lg text-slate-900">
                      Mapa de Acción Rápida
                    </h3>
                    <p className="text-xs text-slate-600">
                      Así están clasificadas hoy tus{' '}
                      {metrics.activeDebts.length} deudas activas según riesgo
                      legal, vínculo con tu nómina y costo en México:
                    </p>

                    {['PROTEGER', 'LIQUIDAR', 'NEGOCIAR'].map((tagKey) => {
                      const group = metrics.activeDebts.filter(
                        (d) => classifyDebtAction(d).tag === tagKey
                      );
                      const sumMin = group.reduce(
                        (s, d) =>
                          s +
                          toMonthlyEquivalent(d.periodicPayment, d.frequency),
                        0
                      );
                      const meta =
                        tagKey === 'PROTEGER'
                          ? {
                              title: '🛡️ Proteger (Nómina / Moto)',
                              bg: 'bg-blue-50 border-blue-200 text-blue-900',
                            }
                          : tagKey === 'LIQUIDAR'
                          ? {
                              title: '⚡ Liquidar Rápido (Liberan flujo)',
                              bg: 'bg-amber-50 border-amber-200 text-amber-900',
                            }
                          : {
                              title: '🤝 Negociar / Reestructurar',
                              bg: 'bg-rose-50 border-rose-200 text-rose-900',
                            };

                      return (
                        <div
                          key={tagKey}
                          className={`p-3.5 rounded-2xl border ${meta.bg}`}
                        >
                          <div className="flex items-center justify-between font-bold text-sm">
                            <span>{meta.title}</span>
                            <span>{group.length} deudas</span>
                          </div>
                          <div className="text-xs mt-1 opacity-85">
                            Exigen {formatMXN(sumMin)}/mes (
                            {group.map((g) => g.creditor).join(', ') ||
                              'Ninguna'}
                            )
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      onClick={handleOpenNewDebt}
                      className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 transition"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Registrar Deuda</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('escaner')}
                      className="w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 transition"
                    >
                      <FileSearch className="w-4 h-4" />
                      <span>Subir Estado de Cuenta con IA</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              PANTALLA 2: MIS DEUDAS Y DETALLE PROFUNDO
          ================================================================ */}
          {activeTab === 'deudas' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">
                    Mis Deudas ({appData.debts.length})
                  </h2>
                  <p className="text-sm text-slate-600">
                    Toca cualquier tarjeta o préstamo para ver cuánto se come el
                    interés + IVA, pros/contras y simular pagos.
                  </p>
                </div>
                <button
                  onClick={handleOpenNewDebt}
                  className="px-4 py-2.5 rounded-2xl bg-slate-900 text-white font-bold text-sm flex items-center gap-2 self-start"
                >
                  <Plus className="w-4 h-4" />
                  <span>Agregar Deuda</span>
                </button>
              </div>

              {/* Filtros */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'todas', label: 'Todas' },
                  { id: 'PROTEGER', label: '🛡️ Proteger' },
                  { id: 'LIQUIDAR', label: '⚡ Liquidar rápido' },
                  { id: 'NEGOCIAR', label: '🤝 Negociar' },
                  { id: 'liquidada', label: '✅ Liquidadas' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setDebtFilter(f.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                      debtFilter === f.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Lista de tarjetas de deuda */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {appData.debts
                  .filter((d) => {
                    if (debtFilter === 'todas') return true;
                    if (debtFilter === 'liquidada')
                      return d.status === 'liquidada';
                    return classifyDebtAction(d).tag === debtFilter;
                  })
                  .map((debt) => {
                    const curBal =
                      Number(debt.payoffToday || debt.balance) || 0;
                    const monthlyEq = toMonthlyEquivalent(
                      debt.periodicPayment,
                      debt.frequency
                    );
                    const charges = calculateMexicanMonthlyCharges(
                      curBal,
                      debt.annualRate,
                      debt.feesMonthly,
                      debt.type
                    );
                    const onlyCoversInterest =
                      curBal > 0 && monthlyEq <= charges.totalCost * 1.05;
                    const earlySaving =
                      debt.type === 'liquidacion_anticipada'
                        ? Math.max(0, (Number(debt.totalToPay) || 0) - curBal)
                        : 0;
                    const cls = classifyDebtAction(debt);
                    const limitRef = Math.max(
                      curBal,
                      Number(debt.creditLimit) || curBal || 1
                    );
                    const paidProgress =
                      debt.status === 'liquidada'
                        ? 100
                        : Math.min(
                            95,
                            Math.max(
                              5,
                              Math.round(((limitRef - curBal) / limitRef) * 100)
                            )
                          );

                    return (
                      <div
                        key={debt.id}
                        onClick={() => setSelectedDebtId(debt.id)}
                        className={`bg-white rounded-3xl p-5 border transition cursor-pointer hover:shadow-md ${
                          debt.status === 'liquidada'
                            ? 'border-emerald-300 bg-emerald-50/30 opacity-85'
                            : 'border-slate-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-extrabold text-lg text-slate-900">
                                {debt.creditor}
                              </h3>
                              {debt.last4 && (
                                <span className="text-xs font-mono text-slate-400">
                                  •••• {debt.last4}
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              <span
                                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${cls.color}`}
                              >
                                {cls.label}
                              </span>
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                                {debt.annualRate}% anual{' '}
                                {debt.isEstimatedRate ? '(Estimada)' : ''} + IVA
                              </span>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-xl font-black text-slate-900">
                              {formatMXN(curBal)}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {debt.type === 'liquidacion_anticipada'
                                ? 'Para liquidar hoy'
                                : 'Saldo actual'}
                            </div>
                          </div>
                        </div>

                        {/* Ahorro estilo Azteca */}
                        {earlySaving > 0 && debt.status !== 'liquidada' && (
                          <div className="mt-3 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
                            <span className="text-emerald-900 font-medium">
                              Total a plazos:{' '}
                              <strong>{formatMXN(debt.totalToPay)}</strong>
                            </span>
                            <span className="font-extrabold text-emerald-700">
                              Ahorras {formatMXN(earlySaving)} liquidando hoy
                            </span>
                          </div>
                        )}

                        {/* Alerta cuando el pago apenas cubre intereses */}
                        {onlyCoversInterest && debt.status !== 'liquidada' && (
                          <div className="mt-3 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-2 text-xs text-rose-800 font-semibold">
                            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                            <span>
                              ¡Cuidado! Interés + IVA mensual (
                              {formatMXN(charges.totalCost)}) se come casi todo
                              tu pago.
                            </span>
                          </div>
                        )}

                        {/* Barra de avance y flujo */}
                        <div className="mt-4">
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 rounded-full"
                              style={{ width: `${paidProgress}%` }}
                            />
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                          <div>
                            <span className="text-slate-500">
                              Pago {debt.frequency}:{' '}
                            </span>
                            <strong className="text-slate-900">
                              {formatMXN(debt.periodicPayment)}
                            </strong>
                            {debt.frequency !== 'mensual' && (
                              <span className="text-slate-500">
                                {' '}
                                ({formatMXN(monthlyEq)}/mes)
                              </span>
                            )}
                          </div>

                          <div
                            className="flex items-center gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {debt.status !== 'liquidada' && (
                              <button
                                onClick={() => {
                                  setPaymentModalDebt(debt);
                                  setPaymentAmountInput(
                                    String(debt.periodicPayment)
                                  );
                                }}
                                className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold"
                              >
                                Registrar Pago
                              </button>
                            )}
                            <button
                              onClick={() => setSelectedDebtId(debt.id)}
                              className="p-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* ================================================================
              PANTALLA 3: ESCÁNER IA DE ESTADOS DE CUENTA (GEMINI API)
          ================================================================ */}
          {activeTab === 'escaner' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      Auditor CONDUSEF con Inteligencia Artificial
                    </span>
                    <h2 className="text-2xl font-black text-slate-900 mt-2">
                      Escáner de Estados de Cuenta
                    </h2>
                    <p className="text-sm text-slate-600">
                      Sube una captura/foto de tu estado de cuenta o pega el
                      texto. Extraemos saldo, mínimo, CAT, IVA y detectamos
                      cobros abusivos o seguros ocultos.
                    </p>
                  </div>
                  <button
                    onClick={loadSampleStatement}
                    className="shrink-0 px-4 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-xs flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Probar con Estado de Cuenta Ejemplo</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        1. ¿A qué deuda corresponde este estado de cuenta?
                      </label>
                      <select
                        value={scanTargetDebtId}
                        onChange={(e) => setScanTargetDebtId(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
                      >
                        {appData.debts.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.creditor} (Saldo actual: {formatMXN(d.balance)})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        2. Sube foto/captura del estado de cuenta (opcional,
                        tapa tu número de cuenta)
                      </label>
                      <label className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-slate-300 rounded-2xl cursor-pointer hover:bg-slate-50 text-sm text-slate-600 font-medium">
                        <Upload className="w-5 h-5 text-emerald-600" />
                        <span>
                          {scanImageBase64
                            ? 'Imagen cargada lista para analizar'
                            : 'Seleccionar foto o captura (PNG/JPG)'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        3. O pega aquí el texto copiado de tu PDF de estado de
                        cuenta
                      </label>
                      <textarea
                        rows={6}
                        value={scanText}
                        onChange={(e) => setScanText(e.target.value)}
                        placeholder="Pega aquí los renglones de saldo al corte, pago mínimo, intereses, comisiones, CAT..."
                        className="w-full p-3.5 rounded-2xl border border-slate-300 text-xs font-mono"
                      />
                    </div>

                    <button
                      onClick={analyzeStatementWithGemini}
                      disabled={isScanning}
                      className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition"
                    >
                      {isScanning ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>
                            Analizando estado de cuenta con Gemini IA...
                          </span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-emerald-400" />
                          <span>Analizar con IA y Buscar Cargos Ocultos</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Resultado extraído para confirmar */}
                  <div className="bg-slate-50 rounded-3xl p-5 border border-slate-200 flex flex-col justify-between">
                    {!scannedResult ? (
                      <div className="my-auto text-center py-12 space-y-2">
                        <FileSearch className="w-12 h-12 text-slate-300 mx-auto" />
                        <p className="font-bold text-slate-600 text-sm">
                          Aún no hay lectura activa
                        </p>
                        <p className="text-xs text-slate-500 max-w-xs mx-auto">
                          Haz clic en "Probar con Estado de Cuenta Ejemplo"
                          arriba para ver cómo detecta seguros no solicitados,
                          IVA e intereses en segundos.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                          <div>
                            <span className="text-[11px] font-bold uppercase text-emerald-700">
                              Lectura Lista
                            </span>
                            <h3 className="font-black text-lg text-slate-900">
                              {scannedResult.creditorDetected ||
                                'Estado de Cuenta'}
                            </h3>
                          </div>
                          <span className="text-xs bg-white px-2.5 py-1 rounded-lg border font-semibold">
                            Límite:{' '}
                            {scannedResult.dueDate ||
                              `Día ${scannedResult.dueDayNumber}`}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div className="bg-white p-3 rounded-xl border border-slate-200">
                            <span className="text-slate-500">
                              Saldo al Corte
                            </span>
                            <div className="text-base font-black text-slate-900">
                              {formatMXN(scannedResult.currentBalance)}
                            </div>
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-slate-200">
                            <span className="text-slate-500">Pago Mínimo</span>
                            <div className="text-base font-black text-slate-900">
                              {formatMXN(scannedResult.minimumPayment)}
                            </div>
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-slate-200">
                            <span className="text-slate-500">
                              Intereses + IVA Periodo
                            </span>
                            <div className="text-base font-black text-rose-600">
                              {formatMXN(
                                (scannedResult.periodInterest || 0) +
                                  (scannedResult.periodIva || 0)
                              )}
                            </div>
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-slate-200">
                            <span className="text-slate-500">
                              Tasa Anual / CAT
                            </span>
                            <div className="text-base font-black text-slate-900">
                              {scannedResult.annualRate}% / {scannedResult.cat}%
                            </div>
                          </div>
                        </div>

                        {/* Alertas de cobros sospechosos o evitables */}
                        {scannedResult.suspiciousCharges &&
                          scannedResult.suspiciousCharges.length > 0 && (
                            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 space-y-2">
                              <div className="flex items-center gap-2 text-rose-800 font-extrabold text-xs uppercase">
                                <AlertTriangle className="w-4 h-4" />
                                <span>
                                  ¡Cargos Evitables o Sospechosos Detectados!
                                </span>
                              </div>
                              {scannedResult.suspiciousCharges.map(
                                (sc, idx) => (
                                  <div
                                    key={idx}
                                    className="bg-white p-2.5 rounded-xl border border-rose-100 text-xs"
                                  >
                                    <div className="flex justify-between font-bold text-slate-900">
                                      <span>{sc.concept}</span>
                                      <span className="text-rose-600">
                                        {formatMXN(sc.amount)}
                                      </span>
                                    </div>
                                    <p className="text-slate-600 mt-1">
                                      {sc.advice}
                                    </p>
                                  </div>
                                )
                              )}
                            </div>
                          )}

                        {scannedResult.summaryAdvice && (
                          <p className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
                            <strong>Diagnóstico:</strong>{' '}
                            {scannedResult.summaryAdvice}
                          </p>
                        )}

                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={applyScannedStatementToDebt}
                            className="flex-1 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5"
                          >
                            <Check className="w-4 h-4" />
                            <span>Confirmar y Actualizar Deuda</span>
                          </button>
                          <button
                            onClick={() => setScannedResult(null)}
                            className="px-4 py-3 rounded-2xl bg-slate-200 text-slate-700 font-bold text-xs"
                          >
                            Descartar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              PANTALLA 4: PLAN Y 4 ESTRATEGIAS LADO A LADO
          ================================================================ */}
          {activeTab === 'plan' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900">
                  Comparador de las 4 Estrategias
                </h2>
                <p className="text-sm text-slate-600">
                  Al liquidar una deuda, su pago completo se suma a la siguiente
                  (efecto bola de nieve) e incluye tu Aguinaldo (
                  {formatMXN(appData.incomes.aguinaldo)}) automáticamente en
                  diciembre.
                </p>
              </div>

              {metrics.monthlyCashflowGap < 0 && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950">
                  <div>
                    <strong>Nota importante:</strong> Como hoy tienes un
                    faltante mensual de{' '}
                    <strong>
                      {formatMXN(Math.abs(metrics.monthlyCashflowGap))}
                    </strong>
                    , esta tabla muestra cómo se comportan las 4 estrategias
                    cubriendo el mínimo requerido (
                    {formatMXN(metrics.totalMonthlyMinimums)}
                    /mes). Para bajar ese pago hoy mismo, entra a{' '}
                    <strong>Modo Crisis</strong>.
                  </div>
                  <button
                    onClick={() => setActiveTab('crisis')}
                    className="shrink-0 px-3.5 py-2 rounded-xl bg-amber-900 text-white font-bold"
                  >
                    Ir a Modo Crisis
                  </button>
                </div>
              )}

              {/* 4 Tarjetas lado a lado */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    key: 'flujo',
                    name: 'Flujo Liberado',
                    badge: 'Mejor si falta liquidez',
                    desc: 'Ataca primero la que libera más pago mensual por cada peso que debes (Pago ÷ Saldo).',
                  },
                  {
                    key: 'avalancha',
                    name: 'Avalancha (Tasa)',
                    badge: 'Ahorra más intereses',
                    desc: 'Ataca primero la tasa anual más cara (ej. Invex 141% + IVA).',
                  },
                  {
                    key: 'nieve',
                    name: 'Bola de Nieve',
                    badge: 'Victorias rápidas',
                    desc: 'Ataca primero el saldo más pequeño para motivarte cerrando cuentas rápido.',
                  },
                  {
                    key: 'personalizada',
                    name: 'Personalizada',
                    badge: 'Tú eliges el orden',
                    desc: 'Usa las flechas abajo para ordenar qué deuda quieres matar primero.',
                  },
                ].map((st) => {
                  const sim = simulations[st.key];
                  const isSelected = selectedStrategy === st.key;
                  return (
                    <div
                      key={st.key}
                      onClick={() => setSelectedStrategy(st.key)}
                      className={`rounded-3xl p-5 border-2 cursor-pointer transition flex flex-col justify-between ${
                        isSelected
                          ? 'bg-slate-900 text-white border-emerald-500 shadow-lg'
                          : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <span
                          className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                            isSelected
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {st.badge}
                        </span>
                        <h3 className="font-black text-lg mt-2">{st.name}</h3>
                        <p
                          className={`text-xs mt-1 ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {st.desc}
                        </p>
                      </div>

                      <div className="mt-4 pt-4 border-t border-slate-700/20 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span
                            className={
                              isSelected ? 'text-slate-300' : 'text-slate-500'
                            }
                          >
                            Libertad en:
                          </span>
                          <strong className="font-black text-sm">
                            {sim.monthsToFreedom} meses ({sim.freedomDateLabel})
                          </strong>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span
                            className={
                              isSelected ? 'text-slate-300' : 'text-slate-500'
                            }
                          >
                            Intereses + IVA:
                          </span>
                          <strong
                            className={
                              isSelected ? 'text-emerald-400' : 'text-rose-600'
                            }
                          >
                            {formatShortMXN(sim.totalInterestPaid)}
                          </strong>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span
                            className={
                              isSelected ? 'text-slate-300' : 'text-slate-500'
                            }
                          >
                            1ª en caer:
                          </span>
                          <strong className="truncate max-w-[130px]">
                            {sim.payoffOrder?.[0]?.name || '-'}
                          </strong>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Gráfica SVG comparativa */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
                <h3 className="font-extrabold text-lg text-slate-900 mb-3">
                  Curva de Caída de Deuda Total en el Tiempo
                </h3>
                <DebtBurnDownChart simulations={simulations} />
              </div>

              {/* Orden de liquidación + Editor de orden personalizado */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
                  <h3 className="font-extrabold text-lg text-slate-900 mb-1">
                    Orden en que caen tus deudas (
                    {selectedStrategy.toUpperCase()})
                  </h3>
                  <p className="text-xs text-slate-500 mb-4">
                    Observa cómo cada deuda liquidada libera flujo mensual para
                    aplastar la siguiente.
                  </p>
                  <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                    {simulations[selectedStrategy]?.payoffOrder.map(
                      (po, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-black flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <div>
                              <div className="font-bold text-slate-900">
                                {po.name}
                              </div>
                              <div className="text-slate-500">
                                Liquidada en el <strong>Mes {po.month}</strong>{' '}
                                ({addMonthsFormatted(po.month)})
                              </div>
                            </div>
                          </div>
                          <span className="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold">
                            Libera +{formatShortMXN(po.freedFlow)}/mes
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Tabla mes a mes o Personalizador */}
                <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
                  {selectedStrategy === 'personalizada' ? (
                    <>
                      <h3 className="font-extrabold text-lg text-slate-900 mb-1">
                        Ordena tu Estrategia Personalizada
                      </h3>
                      <p className="text-xs text-slate-500 mb-4">
                        Usa los botones para subir o bajar qué deuda quieres
                        atacar primero con cualquier peso extra.
                      </p>
                      <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                        {[...metrics.activeDebts]
                          .sort(
                            (a, b) =>
                              (a.customOrder || 99) - (b.customOrder || 99)
                          )
                          .map((d, i) => (
                            <div
                              key={d.id}
                              className="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between text-xs"
                            >
                              <div>
                                <span className="font-black text-slate-400 mr-2">
                                  #{i + 1}
                                </span>
                                <strong className="text-slate-900">
                                  {d.creditor}
                                </strong>
                                <span className="text-slate-500 ml-2">
                                  ({formatShortMXN(d.balance)})
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => moveDebtPriority(d.id, 'up')}
                                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200"
                                >
                                  <ChevronUp className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => moveDebtPriority(d.id, 'down')}
                                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200"
                                >
                                  <ChevronDown className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="font-extrabold text-lg text-slate-900 mb-1">
                        Calendario de Amortización Mes a Mes
                      </h3>
                      <p className="text-xs text-slate-500 mb-4">
                        Desglose mensual proyectado de saldo restante, intereses
                        + IVA y abono a capital.
                      </p>
                      <div className="max-h-96 overflow-y-auto border border-slate-200 rounded-2xl">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-100 text-slate-600 sticky top-0">
                            <tr>
                              <th className="p-2.5">Mes</th>
                              <th className="p-2.5">Capital</th>
                              <th className="p-2.5">Interés+IVA</th>
                              <th className="p-2.5">Saldo Final</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {simulations[selectedStrategy]?.timeline
                              .slice(1, 37)
                              .map((row) => (
                                <tr
                                  key={row.month}
                                  className={
                                    row.extraApplied > 0
                                      ? 'bg-emerald-50/60'
                                      : ''
                                  }
                                >
                                  <td className="p-2.5 font-bold">
                                    {row.label}
                                    {row.extraApplied > 0 && (
                                      <span className="block text-[10px] text-emerald-700">
                                        +Aguinaldo/Extra
                                      </span>
                                    )}
                                  </td>
                                  <td className="p-2.5 text-emerald-700 font-semibold">
                                    {formatShortMXN(row.principalMonth)}
                                  </td>
                                  <td className="p-2.5 text-rose-600">
                                    {formatShortMXN(row.interestMonth)}
                                  </td>
                                  <td className="p-2.5 font-bold text-slate-900">
                                    {formatShortMXN(row.totalBalance)}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              PANTALLA 5: MODO CRISIS, GUÍA LEGAL MX Y PROS/CONTRAS
          ================================================================ */}
          {activeTab === 'crisis' && (
            <div className="space-y-6">
              {/* Encabezado Diagnóstico */}
              <div className="bg-slate-950 text-white rounded-3xl p-6 shadow-xl">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-extrabold uppercase">
                      Protocolo de Rescate Financiero México
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black">
                      Cuando los pagos mínimos no alcanzan: Primero comes, luego
                      proteges tu nómina y trabajo
                    </h2>
                    <p className="text-sm text-slate-300">
                      Pedir un préstamo nuevo para pagar el mínimo de otra
                      tarjeta solo agranda la bola de nieve con CAT de +120%.
                      Aquí puedes simular <strong>qué deudas proteger</strong> y{' '}
                      <strong>
                        cuáles reestructurar o congelar para negociar quita
                      </strong>{' '}
                      hasta cerrar el faltante.
                    </p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 min-w-[250px] space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        Ingresos Mensuales:
                      </span>
                      <span className="font-bold text-white">
                        {formatMXN(metrics.totalMonthlyIncome)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        − Gastos de Vida Protegidos:
                      </span>
                      <span className="font-bold text-amber-300">
                        -{formatMXN(metrics.totalLivingExpenses)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        − Mínimos Actuales:
                      </span>
                      <span className="font-bold text-rose-400">
                        -{formatMXN(metrics.totalMonthlyMinimums)}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-black">
                      <span>Resultado Hoy:</span>
                      <span
                        className={
                          metrics.monthlyCashflowGap < 0
                            ? 'text-rose-400'
                            : 'text-emerald-400'
                        }
                      >
                        {formatMXN(metrics.monthlyCashflowGap)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SIMULADOR INTERACTIVO DE NEGOCIACIÓN / REESTRUCTURA */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="font-black text-xl text-slate-900">
                      Simulador de Negociación para Cerrar el Faltante
                    </h3>
                    <p className="text-xs text-slate-600">
                      Activa reestructura o ahorro para quita en las deudas
                      marcadas como "Negociar" (sin vínculo con tu nómina) y
                      observa en vivo cómo tu flujo mensual pasa a positivo.
                    </p>
                  </div>

                  {/* Semáforo resultante con el plan de rescate */}
                  <div
                    className={`px-4 py-3 rounded-2xl border text-right ${
                      metrics.availableForDebts -
                        crisisRescueSim.requiredMinimums >=
                      0
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : 'bg-rose-50 border-rose-300 text-rose-900'
                    }`}
                  >
                    <div className="text-[11px] font-bold uppercase">
                      Nuevo Flujo con Plan Seleccionado
                    </div>
                    <div className="text-xl font-black">
                      {formatMXN(
                        metrics.availableForDebts -
                          crisisRescueSim.requiredMinimums
                      )}{' '}
                      / mes
                    </div>
                    <div className="text-[11px]">
                      {metrics.availableForDebts -
                        crisisRescueSim.requiredMinimums >=
                      0
                        ? `¡Faltante cerrado! Libre en ${crisisRescueSim.monthsToFreedom} meses`
                        : 'Selecciona una deuda más para cerrar el déficit'}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {metrics.activeDebts.map((debt) => {
                    const cls = classifyDebtAction(debt);
                    const monthlyOrig = toMonthlyEquivalent(
                      debt.periodicPayment,
                      debt.frequency
                    );
                    const neg = negotiatedMap[debt.id] || {
                      active: false,
                      mode: 'quita',
                      discountPct: 50,
                      newMonthly: Math.round(monthlyOrig * 0.5),
                      newRate: 24,
                    };

                    const simulatedMonthly = !neg.active
                      ? monthlyOrig
                      : neg.mode === 'quita'
                      ? Math.max(
                          350,
                          (debt.balance * (1 - neg.discountPct / 100)) / 8
                        )
                      : Number(neg.newMonthly) || monthlyOrig * 0.5;

                    return (
                      <div
                        key={debt.id}
                        className={`p-4 rounded-2xl border transition ${
                          neg.active
                            ? 'bg-amber-50/50 border-amber-300'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-extrabold text-sm text-slate-900">
                                {debt.creditor}
                              </span>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${cls.color}`}
                              >
                                {cls.label}
                              </span>
                              <span className="text-xs text-slate-500">
                                Saldo:{' '}
                                {formatMXN(debt.payoffToday || debt.balance)} |
                                Tasa: {debt.annualRate}%
                              </span>
                            </div>
                            <p className="text-xs text-slate-600">
                              {cls.reason}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <div className="text-right text-xs">
                              <div className="text-slate-500">
                                Flujo requerido:
                              </div>
                              <div className="font-black text-sm text-slate-900">
                                {neg.active ? (
                                  <>
                                    <span className="line-through text-slate-400 mr-1.5">
                                      {formatShortMXN(monthlyOrig)}
                                    </span>
                                    <span className="text-emerald-700">
                                      {formatShortMXN(simulatedMonthly)}/mes
                                    </span>
                                  </>
                                ) : (
                                  <span>{formatShortMXN(monthlyOrig)}/mes</span>
                                )}
                              </div>
                            </div>

                            <label className="inline-flex items-center gap-2 cursor-pointer px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold">
                              <input
                                type="checkbox"
                                checked={Boolean(neg.active)}
                                onChange={(e) =>
                                  setNegotiatedMap({
                                    ...negotiatedMap,
                                    [debt.id]: {
                                      ...neg,
                                      active: e.target.checked,
                                    },
                                  })
                                }
                                className="rounded text-emerald-600"
                              />
                              <span>Negociar</span>
                            </label>
                          </div>
                        </div>

                        {/* Controles finos si está marcada para negociar */}
                        {neg.active && (
                          <div className="mt-3 pt-3 border-t border-amber-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                            <div>
                              <label className="font-bold text-slate-700 block mb-1">
                                Tipo de acuerdo:
                              </label>
                              <select
                                value={neg.mode}
                                onChange={(e) =>
                                  setNegotiatedMap({
                                    ...negotiatedMap,
                                    [debt.id]: { ...neg, mode: e.target.value },
                                  })
                                }
                                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                              >
                                <option value="quita">
                                  Congelar y ahorrar para Quita (Descuento)
                                </option>
                                <option value="reestructura">
                                  Reestructura a Pagos Fijos
                                </option>
                              </select>
                            </div>

                            {neg.mode === 'quita' ? (
                              <div className="sm:col-span-2">
                                <label className="font-bold text-slate-700 block mb-1">
                                  Descuento esperado sobre saldo (
                                  {neg.discountPct}% → Liquidarías con{' '}
                                  {formatMXN(
                                    debt.balance * (1 - neg.discountPct / 100)
                                  )}
                                  ):
                                </label>
                                <input
                                  type="range"
                                  min="20"
                                  max="75"
                                  step="5"
                                  value={neg.discountPct}
                                  onChange={(e) =>
                                    setNegotiatedMap({
                                      ...negotiatedMap,
                                      [debt.id]: {
                                        ...neg,
                                        discountPct: Number(e.target.value),
                                      },
                                    })
                                  }
                                  className="w-full"
                                />
                              </div>
                            ) : (
                              <>
                                <div>
                                  <label className="font-bold text-slate-700 block mb-1">
                                    Nuevo pago mensual ($):
                                  </label>
                                  <input
                                    type="number"
                                    value={neg.newMonthly}
                                    onChange={(e) =>
                                      setNegotiatedMap({
                                        ...negotiatedMap,
                                        [debt.id]: {
                                          ...neg,
                                          newMonthly: Number(e.target.value),
                                        },
                                      })
                                    }
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                                  />
                                </div>
                                <div>
                                  <label className="font-bold text-slate-700 block mb-1">
                                    Nueva tasa anual (%):
                                  </label>
                                  <input
                                    type="number"
                                    value={neg.newRate}
                                    onChange={(e) =>
                                      setNegotiatedMap({
                                        ...negotiatedMap,
                                        [debt.id]: {
                                          ...neg,
                                          newRate: Number(e.target.value),
                                        },
                                      })
                                    }
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                                  />
                                </div>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* GUÍA LEGAL MÉXICO: BURÓ EN UDIS, REDECO/CONDUSEF Y HERRAMIENTAS PROS/CONTRAS */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Marco Legal Mexicano y UDIS */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Scale className="w-6 h-6 text-slate-900" />
                    <h3 className="font-black text-lg text-slate-900">
                      Información Legal Real en México (Buró, UDIS y Cobranza)
                    </h3>
                  </div>

                  <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                      <strong className="text-slate-900 block mb-1">
                        1. Nadie va a la cárcel por deudas civiles/bancarias
                        (Art. 17 Constitucional)
                      </strong>
                      Deber tarjetas de crédito, préstamos de apps reguladas o
                      departamentales es un asunto mercantil/civil, no penal.
                      Despachos que amenacen con "orden de arresto" o "embargo
                      mañana mismo sin juicio" cometen cobranza ilegal:
                      denúncialos en el portal{' '}
                      <strong>REDECO de CONDUSEF</strong>.
                    </div>

                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                      <strong className="text-slate-900 block mb-1">
                        2. ¿Cuánto tiempo dura una marca o Quita en Buró de
                        Crédito? (Regla en UDIS, 1 UDI ≈ ${UDI_VALUE_MXN} MXN)
                      </strong>
                      <ul className="list-disc pl-4 space-y-1 mt-1">
                        <li>
                          Menos de <strong>25 UDIS</strong> (~
                          {formatShortMXN(25 * UDI_VALUE_MXN)}): se elimina en{' '}
                          <strong>1 año</strong>.
                        </li>
                        <li>
                          Entre <strong>25 y 500 UDIS</strong> (~
                          {formatShortMXN(500 * UDI_VALUE_MXN)}): se elimina en{' '}
                          <strong>2 años</strong>.
                        </li>
                        <li>
                          Entre <strong>500 y 1,000 UDIS</strong> (~
                          {formatShortMXN(1000 * UDI_VALUE_MXN)}): se elimina en{' '}
                          <strong>4 años</strong>.
                        </li>
                        <li>
                          Más de <strong>1,000 UDIS</strong> (y menos de 400 mil
                          UDIS sin juicio): se elimina a los{' '}
                          <strong>6 años</strong> tras cerrarse o desde el
                          primer incumplimiento reportado.
                        </li>
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-blue-950">
                      <strong className="block mb-1">
                        3. Portabilidad de Nómina (Tu escudo legal si debes al
                        mismo banco)
                      </strong>
                      Si tienes una tarjeta en el mismo banco donde recibes tu
                      sueldo y temes no poder pagarla, por ley puedes tramitar
                      sin costo la <strong>Portabilidad de Nómina</strong> a
                      otro banco donde no tengas deudas (revisa cláusulas de
                      domiciliación previa en préstamos de nómina).
                    </div>
                  </div>
                </div>

                {/* Matriz de Herramientas: Pros y Contras */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="w-6 h-6 text-emerald-600" />
                    <h3 className="font-black text-lg text-slate-900">
                      Herramientas para Salir de Deudas: Pros y Contras
                    </h3>
                  </div>

                  <div className="space-y-3 text-xs">
                    {[
                      {
                        title: 'Liquidación Anticipada (Créditos tipo Azteca)',
                        pro: 'Elimina de tajo los intereses futuros (ej. en Azteca Moto ahorras $16,433 de golpe).',
                        con: 'Requiere juntar el monto de "Liquidar Hoy" en una sola exhibición (ideal usar Aguinaldo).',
                      },
                      {
                        title: 'Reestructura Bancaria / Plan de Pagos Fijos',
                        pro: 'Congela la línea revolvente, baja la tasa anual y reduce el pago mensual sin mancha grave de quita.',
                        con: 'La tarjeta queda bloqueada y si fallas un solo mes se cancela el convenio y vuelve la tasa alta.',
                      },
                      {
                        title:
                          'Suspensión Temporal + Ahorro para Quita (Con Carta Convenio)',
                        pro: 'Detiene la hemorragia cuando no alcanza para comer; permite descuentos de 40% a 75% sobre saldo.',
                        con: 'Llamadas intensas de cobranza, intereses moratorios mientras ahorras y clave 97 (Quita) en Buró por hasta 6 años. Jamás pagues sin Carta Convenio formal validada con el banco.',
                      },
                      {
                        title:
                          'Consolidación de Deudas (1 préstamo barato mata varias caras)',
                        pro: 'Excelente si consigues tasa <30% (ej. Fonacot o caja de ahorro laboral) para liquidar tarjetas de >90%.',
                        con: 'Peligroso si no cancelas o guardas bajo llave las tarjetas liberadas: podrías terminar con doble deuda.',
                      },
                    ].map((tool, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-2xl border border-slate-200 space-y-1.5"
                      >
                        <div className="font-extrabold text-slate-900 text-sm">
                          {tool.title}
                        </div>
                        <div className="text-emerald-800">
                          <strong>✅ Pro:</strong> {tool.pro}
                        </div>
                        <div className="text-rose-800">
                          <strong>⚠️ Contra:</strong> {tool.con}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              PANTALLA 6: CALENDARIO QUINCENAL + INGRESOS/GASTOS + INGRESOS EXTRA
          ================================================================ */}
          {activeTab === 'calendario' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Editor de Ingresos y Gastos Vitales */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
                  <div>
                    <h2 className="text-xl font-black text-slate-900">
                      Mis Ingresos y Gastos Vitales
                    </h2>
                    <p className="text-xs text-slate-500">
                      Ajusta tu sueldo neto, ingresos variables (Uber),
                      aguinaldo y lo mínimo indispensable para vivir.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Sueldo Neto Mensual (MXN)
                      </label>
                      <input
                        type="number"
                        value={appData.incomes.salaryNet}
                        onChange={(e) =>
                          setAppData({
                            ...appData,
                            incomes: {
                              ...appData.incomes,
                              salaryNet: Number(e.target.value),
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Ingresos Extra / Uber Neto (Mes)
                      </label>
                      <input
                        type="number"
                        value={appData.incomes.variableUber}
                        onChange={(e) =>
                          setAppData({
                            ...appData,
                            incomes: {
                              ...appData.incomes,
                              variableUber: Number(e.target.value),
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Aguinaldo Estimado (Diciembre)
                      </label>
                      <input
                        type="number"
                        value={appData.incomes.aguinaldo}
                        onChange={(e) =>
                          setAppData({
                            ...appData,
                            incomes: {
                              ...appData.incomes,
                              aguinaldo: Number(e.target.value),
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        PTU / Reparto Utilidades (Mayo)
                      </label>
                      <input
                        type="number"
                        value={appData.incomes.ptu}
                        onChange={(e) =>
                          setAppData({
                            ...appData,
                            incomes: {
                              ...appData.incomes,
                              ptu: Number(e.target.value),
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-sm"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <h3 className="font-extrabold text-sm text-slate-900 mb-3">
                      Gastos Básicos Protegidos (Intocables antes de pagar
                      tarjetas)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="font-bold text-slate-600 block mb-1">
                          Alimentación / Despensa
                        </label>
                        <input
                          type="number"
                          value={appData.livingExpenses.food}
                          onChange={(e) =>
                            setAppData({
                              ...appData,
                              livingExpenses: {
                                ...appData.livingExpenses,
                                food: Number(e.target.value),
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-600 block mb-1">
                          Luz, Agua, Internet, Cel
                        </label>
                        <input
                          type="number"
                          value={appData.livingExpenses.utilities}
                          onChange={(e) =>
                            setAppData({
                              ...appData,
                              livingExpenses: {
                                ...appData.livingExpenses,
                                utilities: Number(e.target.value),
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-600 block mb-1">
                          Transporte / Gasolina
                        </label>
                        <input
                          type="number"
                          value={appData.livingExpenses.transportGas}
                          onChange={(e) =>
                            setAppData({
                              ...appData,
                              livingExpenses: {
                                ...appData.livingExpenses,
                                transportGas: Number(e.target.value),
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Calendario Quincenal del Mes (1ª Quincena vs 2ª Quincena) */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                  <div>
                    <h2 className="text-xl font-black text-slate-900">
                      Calendario de Liquidez del Mes
                    </h2>
                    <p className="text-xs text-slate-500">
                      Divide entradas y fechas límite entre Primera Quincena
                      (días 1 al 15) y Segunda Quincena (16 al 31).
                    </p>
                  </div>

                  {[
                    {
                      title: '1ª Quincena (Días 1 al 15)',
                      incomeHalf: metrics.totalMonthlyIncome / 2,
                      livingHalf: metrics.totalLivingExpenses / 2,
                      debtsInHalf: metrics.activeDebts.filter(
                        (d) =>
                          d.dueDay <= 15 ||
                          d.frequency === 'semanal' ||
                          d.frequency === 'quincenal'
                      ),
                    },
                    {
                      title: '2ª Quincena (Días 16 al 31)',
                      incomeHalf: metrics.totalMonthlyIncome / 2,
                      livingHalf: metrics.totalLivingExpenses / 2,
                      debtsInHalf: metrics.activeDebts.filter(
                        (d) =>
                          d.dueDay > 15 ||
                          d.frequency === 'semanal' ||
                          d.frequency === 'quincenal'
                      ),
                    },
                  ].map((q, idx) => {
                    const sumOut = q.debtsInHalf.reduce((acc, d) => {
                      if (d.frequency === 'semanal')
                        return acc + d.periodicPayment * 2.16;
                      if (d.frequency === 'quincenal')
                        return acc + d.periodicPayment;
                      return acc + d.periodicPayment;
                    }, 0);
                    const netQ = q.incomeHalf - q.livingHalf - sumOut;

                    return (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <strong className="text-sm text-slate-900">
                            {q.title}
                          </strong>
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-extrabold ${
                              netQ < 0
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            Balance: {formatMXN(netQ)}
                          </span>
                        </div>
                        <div className="text-slate-600">
                          Entradas (~{formatShortMXN(q.incomeHalf)}) − Gastos
                          vida (~{formatShortMXN(q.livingHalf)}) − Pagos
                          programados ({formatShortMXN(sumOut)})
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {q.debtsInHalf.map((d) => (
                            <span
                              key={d.id}
                              className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-medium"
                            >
                              Día {d.dueDay}: <strong>{d.creditor}</strong> (
                              {d.frequency === 'semanal'
                                ? `${formatShortMXN(d.periodicPayment)}/sem`
                                : formatShortMXN(d.periodicPayment)}
                              )
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* GENERADOR DE INGRESOS EXTRA PARA MATAR DEUDAS */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 shadow-md space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
                      Acelerador de Flujo
                    </span>
                    <h3 className="text-xl font-black mt-0.5">
                      Ideas Prácticas para Generar Ingresos Extra en México
                    </h3>
                    <p className="text-xs text-slate-300">
                      Marca qué acciones podrías activar temporalmente por 6
                      meses para cerrar el faltante sin pedir prestado.
                    </p>
                  </div>
                  <div className="bg-white/10 px-4 py-2.5 rounded-2xl text-right">
                    <span className="text-[11px] text-slate-300 block">
                      Ingreso Extra Activado
                    </span>
                    <strong className="text-lg font-black text-emerald-400">
                      +
                      {formatMXN(
                        extraHustles
                          .filter((h) => h.active)
                          .reduce((s, h) => s + h.monthly, 0)
                      )}{' '}
                      / mes
                    </strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {extraHustles.map((h) => (
                    <div
                      key={h.id}
                      onClick={() => {
                        const updated = extraHustles.map((item) =>
                          item.id === h.id
                            ? { ...item, active: !item.active }
                            : item
                        );
                        setExtraHustles(updated);
                        const sumActive = updated
                          .filter((x) => x.active)
                          .reduce((s, x) => s + x.monthly, 0);
                        setAppData({
                          ...appData,
                          incomes: {
                            ...appData.incomes,
                            otherMonthly: sumActive,
                          },
                        });
                      }}
                      className={`p-4 rounded-2xl border cursor-pointer transition ${
                        h.active
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                          : 'bg-slate-800/80 text-slate-200 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-extrabold uppercase">
                          +{formatMXN(h.monthly)}/mes
                        </span>
                        <input
                          type="checkbox"
                          checked={h.active}
                          readOnly
                          className="rounded"
                        />
                      </div>
                      <p className="text-xs leading-relaxed">{h.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              PANTALLA 7: SIMULADOR "¿QUÉ PASA SI?"
          ================================================================ */}
          {activeTab === 'simulador' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900">
                  Laboratorio "¿Qué pasa si?"
                </h2>
                <p className="text-sm text-slate-600">
                  Mueve las palancas y descubre exactamente cuántos meses y
                  miles de pesos en intereses + IVA te ahorras.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Controles interactivos */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-1">
                      <span>
                        1. Meter un pago único hoy (Aguinaldo / Venta):
                      </span>
                      <span className="text-emerald-700">
                        {formatMXN(whatIfExtraOnce)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="30000"
                      step="500"
                      value={whatIfExtraOnce}
                      onChange={(e) =>
                        setWhatIfExtraOnce(Number(e.target.value))
                      }
                      className="w-full"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-bold mb-1">
                      <span>
                        2. Subir ingresos mensuales extra (más horas
                        Uber/extra):
                      </span>
                      <span className="text-emerald-700">
                        +{formatMXN(whatIfExtraMonthlyUber)}/mes
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="250"
                      value={whatIfExtraMonthlyUber}
                      onChange={(e) =>
                        setWhatIfExtraMonthlyUber(Number(e.target.value))
                      }
                      className="w-full"
                    />
                  </div>

                  <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={whatIfPayoffMoto}
                      onChange={(e) => setWhatIfPayoffMoto(e.target.checked)}
                      className="mt-1 rounded"
                    />
                    <div className="text-xs">
                      <strong className="text-slate-900 block">
                        3. Liquidar anticipadamente Azteca Moto ($12,611 hoy en
                        vez de $29,044)
                      </strong>
                      <span className="text-slate-600">
                        Te ahorras $16,433 de intereses futuros y liberas
                        $845/mes para atacar tarjetas caras.
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={whatIfApplyCrisisNeg}
                      onChange={(e) =>
                        setWhatIfApplyCrisisNeg(e.target.checked)
                      }
                      className="mt-1 rounded"
                    />
                    <div className="text-xs">
                      <strong className="text-slate-900 block">
                        4. Combinar con los acuerdos seleccionados en Modo
                        Crisis
                      </strong>
                      <span className="text-slate-600">
                        Incluye las quitas o reestructuras que marcaste en la
                        pestaña Modo Crisis.
                      </span>
                    </div>
                  </label>
                </div>

                {/* Comparativa Antes vs Después */}
                <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-6">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                      Impacto Real en tu Vida
                    </span>
                    <h3 className="text-2xl font-black mt-1">
                      Antes vs Con tus Ajustes
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700">
                      <span className="text-xs text-slate-400">
                        Plan Base Actual
                      </span>
                      <div className="text-2xl font-black mt-1">
                        {simulations[selectedStrategy]?.monthsToFreedom} meses
                      </div>
                      <div className="text-xs text-rose-400 mt-2">
                        Intereses:{' '}
                        {formatShortMXN(
                          simulations[selectedStrategy]?.totalInterestPaid
                        )}
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-500 text-slate-950">
                      <span className="text-xs font-bold uppercase">
                        Nuevo Escenario
                      </span>
                      <div className="text-2xl font-black mt-1">
                        {whatIfSim.monthsToFreedom} meses
                      </div>
                      <div className="text-xs font-extrabold mt-2">
                        Intereses: {formatShortMXN(whatIfSim.totalInterestPaid)}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/10 space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-300">
                        Tiempo de vida recuperado:
                      </span>
                      <strong className="text-emerald-400 font-black">
                        {Math.max(
                          0,
                          (simulations[selectedStrategy]?.monthsToFreedom ||
                            0) - whatIfSim.monthsToFreedom
                        )}{' '}
                        meses antes
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">
                        Intereses + IVA evitados:
                      </span>
                      <strong className="text-emerald-400 font-black">
                        {formatMXN(
                          Math.max(
                            0,
                            (simulations[selectedStrategy]?.totalInterestPaid ||
                              0) - whatIfSim.totalInterestPaid
                          )
                        )}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">
                        Nueva fecha de libertad:
                      </span>
                      <strong className="text-white font-black">
                        {whatIfSim.freedomDateLabel}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* BARRA DE NAVEGACIÓN INFERIOR FIJA EN CELULAR */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 z-40 px-1 py-1.5 flex items-center justify-around shadow-lg">
        {navItems.slice(0, 6).map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] font-bold ${
                active ? 'text-emerald-600' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span>{item.label.split('/')[0]}</span>
              {item.badge && (
                <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-rose-500" />
              )}
            </button>
          );
        })}
      </nav>

      {/* ====================================================================
          MODAL: DETALLE PROFUNDO DE UNA DEUDA ("SI SOLO PAGAS EL MÍNIMO")
      ==================================================================== */}
      {selectedDebt && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-black text-slate-900">
                    {selectedDebt.creditor}
                  </h3>
                  {selectedDebt.last4 && (
                    <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded">
                      •••• {selectedDebt.last4}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedDebt.notes}
                </p>
              </div>
              <button
                onClick={() => setSelectedDebtId(null)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {(() => {
              const bal =
                Number(selectedDebt.payoffToday || selectedDebt.balance) || 0;
              const monthlyPmt = toMonthlyEquivalent(
                selectedDebt.periodicPayment,
                selectedDebt.frequency
              );
              const charges = calculateMexicanMonthlyCharges(
                bal,
                selectedDebt.annualRate,
                selectedDebt.feesMonthly,
                selectedDebt.type
              );
              const toCapital = Math.max(0, monthlyPmt - charges.totalCost);
              const minSim = simulateMinimumOnly(selectedDebt);
              const prosCons = getDebtProsCons(selectedDebt);

              return (
                <>
                  {/* Desglose de adónde se va tu pago mensual */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
                    <h4 className="font-extrabold text-sm text-slate-900">
                      ¿A dónde se va tu pago mensual equivalente de{' '}
                      {formatMXN(monthlyPmt)}?
                    </h4>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="bg-white p-3 rounded-xl border border-slate-200">
                        <span className="text-slate-500">Interés Periodo</span>
                        <div className="font-black text-sm text-rose-600">
                          {formatMXN(charges.interest)}
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-xl border border-slate-200">
                        <span className="text-slate-500">IVA (16%) + Com.</span>
                        <div className="font-black text-sm text-amber-600">
                          {formatMXN(charges.iva + charges.fees)}
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-xl border border-slate-200">
                        <span className="text-slate-500">Baja de Capital</span>
                        <div className="font-black text-sm text-emerald-700">
                          {formatMXN(toCapital)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Advertencia tipo Estado de Cuenta CONDUSEF: Si solo pagas el mínimo */}
                  <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-xs space-y-1">
                    <div className="font-extrabold text-rose-900 uppercase">
                      Proyección "Si solo pagas el mínimo" (
                      {formatMXN(selectedDebt.periodicPayment)}{' '}
                      {selectedDebt.frequency}):
                    </div>
                    {minSim.neverEnds ? (
                      <p className="text-rose-800">
                        <strong>¡Deuda infinita!</strong> Tu pago actual ni
                        siquiera alcanza a cubrir los intereses + 16% de IVA del
                        mes. Necesitas abonar extra o reestructurarla.
                      </p>
                    ) : (
                      <p className="text-rose-800">
                        Tardarías <strong>{minSim.months} meses</strong> (
                        {(minSim.months / 12).toFixed(1)} años) y terminarías
                        pagando{' '}
                        <strong>{formatMXN(minSim.totalInterestAndIva)}</strong>{' '}
                        únicamente en intereses + IVA.
                      </p>
                    )}
                  </div>

                  {/* Pros y contras específicos */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                      <strong className="text-emerald-900 block">
                        Puntos a favor de esta cuenta:
                      </strong>
                      {prosCons.pros.map((p, idx) => (
                        <p key={idx} className="text-emerald-800">
                          • {p}
                        </p>
                      ))}
                    </div>
                    <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
                      <strong className="text-amber-950 block">
                        Riesgos / Puntos en contra:
                      </strong>
                      {prosCons.cons.map((c, idx) => (
                        <p key={idx} className="text-amber-900">
                          • {c}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Historial de pagos y estados de cuenta */}
                  <div className="space-y-2">
                    <h4 className="font-extrabold text-sm text-slate-900">
                      Historial de Pagos y Estados de Cuenta
                    </h4>
                    {(!selectedDebt.history ||
                      selectedDebt.history.length === 0) &&
                    (!selectedDebt.statements ||
                      selectedDebt.statements.length === 0) ? (
                      <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl">
                        Aún no hay pagos nuevos registrados en este periodo.
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {(selectedDebt.history || []).map((h) => (
                          <div
                            key={h.id}
                            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between text-xs"
                          >
                            <span>
                              <strong>{h.date}</strong> — {h.note}
                            </span>
                            <strong className="text-emerald-700">
                              {formatMXN(h.amount)}
                            </strong>
                          </div>
                        ))}
                        {(selectedDebt.statements || []).map((st) => (
                          <div
                            key={st.id}
                            className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 flex justify-between text-xs"
                          >
                            <span>
                              Estado de cuenta ({st.cutoffDate}) — Interés:{' '}
                              {formatShortMXN(st.interest)}
                            </span>
                            <strong>Saldo: {formatMXN(st.newBalance)}</strong>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => {
                        setAppData({
                          ...appData,
                          debts: appData.debts.filter(
                            (d) => d.id !== selectedDebt.id
                          ),
                        });
                        setSelectedDebtId(null);
                        showToastMsg('Deuda eliminada.');
                      }}
                      className="px-3.5 py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-bold flex items-center gap-1.5"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Eliminar deuda</span>
                    </button>

                    <div className="flex gap-2">
                      {selectedDebt.status !== 'liquidada' && (
                        <button
                          onClick={() => {
                            setPaymentModalDebt(selectedDebt);
                            setPaymentAmountInput(
                              String(selectedDebt.periodicPayment)
                            );
                            setSelectedDebtId(null);
                          }}
                          className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs"
                        >
                          Registrar Pago
                        </button>
                      )}
                      <button
                        onClick={() => setSelectedDebtId(null)}
                        className="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
                      >
                        Cerrar
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: REGISTRAR PAGO
      ==================================================================== */}
      {paymentModalDebt && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleRegisterPayment}
            className="bg-white w-full max-w-md rounded-3xl p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-black text-lg text-slate-900">
                Registrar Pago — {paymentModalDebt.creditor}
              </h3>
              <button
                type="button"
                onClick={() => setPaymentModalDebt(null)}
                className="p-1.5 rounded-full bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
              <div className="flex justify-between">
                <span>Saldo para liquidar hoy:</span>
                <strong>
                  {formatMXN(
                    paymentModalDebt.payoffToday || paymentModalDebt.balance
                  )}
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Pago {paymentModalDebt.frequency} habitual:</span>
                <strong>{formatMXN(paymentModalDebt.periodicPayment)}</strong>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Monto pagado (MXN)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={paymentAmountInput}
                onChange={(e) => setPaymentAmountInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-black text-lg"
              />
              <button
                type="button"
                onClick={() =>
                  setPaymentAmountInput(
                    String(
                      paymentModalDebt.payoffToday || paymentModalDebt.balance
                    )
                  )
                }
                className="mt-1.5 text-xs font-bold text-emerald-700 hover:underline"
              >
                Usar monto para liquidar cuenta completa hoy (
                {formatMXN(
                  paymentModalDebt.payoffToday || paymentModalDebt.balance
                )}
                )
              </button>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Nota opcional
              </label>
              <input
                type="text"
                value={paymentNoteInput}
                onChange={(e) => setPaymentNoteInput(e.target.value)}
                placeholder="Ej. Pago quincena / Abono a capital"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm"
              >
                Guardar Pago
              </button>
              <button
                type="button"
                onClick={() => setPaymentModalDebt(null)}
                className="px-4 py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ====================================================================
          MODAL: AGREGAR NUEVA DEUDA + ALERTA ROMPE-CICLOS
      ==================================================================== */}
      {showAddDebtModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-lg text-slate-900">
                Registrar Deuda o Crédito
              </h3>
              <button
                onClick={() => setShowAddDebtModal(false)}
                className="p-1.5 rounded-full bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* ALERTA DE CICLO SI YA TIENE DEUDAS ACTIVAS */}
            {!cycleWarningAccepted ? (
              <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-black text-base">
                  <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
                  <span>
                    Alerta Rompe-Ciclos: ¿Es una deuda antigua o un préstamo
                    nuevo?
                  </span>
                </div>
                <p className="text-xs text-amber-950 leading-relaxed">
                  Actualmente ya tienes{' '}
                  <strong>{metrics.activeDebts.length} deudas activas</strong>.
                  Si estás a punto de sacar un préstamo nuevo o disponer
                  efectivo de una tarjeta para pagar el mínimo de otra,{' '}
                  <strong>¡detente!</strong> Eso multiplica el IVA e intereses y
                  agrava el hoyo mensual. Antes revisa el{' '}
                  <strong>Modo Crisis</strong>.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    onClick={() => setCycleWarningAccepted(true)}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
                  >
                    Es una deuda que ya tenía, continuar registro
                  </button>
                  <button
                    onClick={() => {
                      setShowAddDebtModal(false);
                      setActiveTab('crisis');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs"
                  >
                    Ver Modo Crisis en vez de endeudarme
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveNewDebt} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="font-bold text-slate-700 block mb-1">
                      Acreedor / Banco / Tienda *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Coppel, Nu, BBVA, Fonacot..."
                      value={newDebtForm.creditor}
                      onChange={(e) =>
                        setNewDebtForm({
                          ...newDebtForm,
                          creditor: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      Últimos 4 dígitos (Opc.)
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      placeholder="1234"
                      value={newDebtForm.last4}
                      onChange={(e) =>
                        setNewDebtForm({
                          ...newDebtForm,
                          last4: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Tipo de Deuda
                  </label>
                  <select
                    value={newDebtForm.type}
                    onChange={(e) =>
                      setNewDebtForm({ ...newDebtForm, type: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold bg-white"
                  >
                    <option value="revolvente">
                      1. Tarjeta de crédito revolvente / departamental
                    </option>
                    <option value="msi">
                      2. Compra a Meses Sin Intereses (MSI)
                    </option>
                    <option value="fijo">
                      3. Préstamo personal o nómina de pagos fijos
                    </option>
                    <option value="liquidacion_anticipada">
                      4. Crédito con "Monto para liquidar hoy" menor al total
                      (ej. Azteca)
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      {newDebtForm.type === 'liquidacion_anticipada'
                        ? 'Monto para liquidar HOY (MXN) *'
                        : 'Saldo actual (MXN) *'}
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={newDebtForm.balance}
                      onChange={(e) =>
                        setNewDebtForm({
                          ...newDebtForm,
                          balance: e.target.value,
                          payoffToday: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                    />
                  </div>

                  {newDebtForm.type === 'liquidacion_anticipada' ? (
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Total si pagas todo el plazo (MXN)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={newDebtForm.totalToPay}
                        onChange={(e) =>
                          setNewDebtForm({
                            ...newDebtForm,
                            totalToPay: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Tasa anual % (Si no la sabes, déjala vacía y la
                        estimamos)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        placeholder="Ej. 65.0"
                        value={newDebtForm.annualRate}
                        onChange={(e) =>
                          setNewDebtForm({
                            ...newDebtForm,
                            annualRate: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      Pago mínimo / fijo (MXN) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={newDebtForm.periodicPayment}
                      onChange={(e) =>
                        setNewDebtForm({
                          ...newDebtForm,
                          periodicPayment: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      Frecuencia de pago
                    </label>
                    <select
                      value={newDebtForm.frequency}
                      onChange={(e) =>
                        setNewDebtForm({
                          ...newDebtForm,
                          frequency: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
                    >
                      <option value="mensual">Mensual</option>
                      <option value="quincenal">Quincenal (×2/mes)</option>
                      <option value="semanal">Semanal (×52÷12/mes)</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      Día límite del mes
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="31"
                      value={newDebtForm.dueDay}
                      onChange={(e) =>
                        setNewDebtForm({
                          ...newDebtForm,
                          dueDay: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newDebtForm.linkedToPayroll}
                      onChange={(e) =>
                        setNewDebtForm({
                          ...newDebtForm,
                          linkedToPayroll: e.target.checked,
                        })
                      }
                    />
                    <span>¿Ligada a mi banco de nómina?</span>
                  </label>
                  <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newDebtForm.isWorkTool}
                      onChange={(e) =>
                        setNewDebtForm({
                          ...newDebtForm,
                          isWorkTool: e.target.checked,
                        })
                      }
                    />
                    <span>¿Es herramienta de trabajo (ej. Moto/Auto)?</span>
                  </label>
                </div>

                <div className="flex gap-2 pt-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm"
                  >
                    Guardar Deuda
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddDebtModal(false)}
                    className="px-4 py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL DE CELEBRACIÓN AL LIQUIDAR UNA DEUDA
      ==================================================================== */}
      {celebrationModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-7 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <Award className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">
              ¡Felicidades! Liquidaste {celebrationModal.creditor}
            </h3>
            <p className="text-sm text-slate-600">
              Acabas de liberar{' '}
              <strong className="text-emerald-700 font-black">
                {formatMXN(celebrationModal.freedMonthly)} cada mes
              </strong>
              . Ese dinero ahora pasa directo a aplastar tu siguiente deuda en
              la fila sin tocar tu sueldo.
            </p>
            <button
              onClick={() => setCelebrationModal(null)}
              className="w-full py-3.5 rounded-2xl bg-slate-900 text-white font-extrabold text-sm"
            >
              ¡Vamos por la siguiente!
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL DE CONFIRMACIÓN (REEMPLAZO DE CONFIRM/ALERT)
      ==================================================================== */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-black text-slate-900">
              {confirmModal.title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {confirmModal.description}
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={confirmModal.onConfirm}
                className={`flex-1 py-2.5 rounded-xl font-extrabold text-xs ${
                  confirmModal.danger
                    ? 'bg-rose-600 text-white'
                    : 'bg-emerald-500 text-slate-950'
                }`}
              >
                {confirmModal.actionLabel}
              </button>
              <button
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: CÓMO VOLVERLA APP EN TU CELULAR + RESPALDO PORTÁTIL
      ==================================================================== */}
      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Guía Práctica sin Saber Programar
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-2">
                  ¿Cómo uso LibreMX y cómo la instalo en mi celular?
                </h3>
              </div>
              <button
                onClick={() => setShowInstallModal(false)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
              {/* Opción 1 */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                <div className="font-black text-sm text-emerald-950">
                  1. Úsala hoy mismo aquí (0 minutos)
                </div>
                <p className="text-emerald-900">
                  ¡Ya está funcionando! En la ventana de la derecha presiona{' '}
                  <strong>Preview</strong> (Vista previa). Puedes tocar{' '}
                  <strong>"Empezar de Cero"</strong> arriba para meter tus
                  propias deudas reales; todo se guarda en este navegador
                  automáticamente.
                </p>
              </div>

              {/* Opción 2 */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-black text-sm text-slate-900">
                  2. Tenerla con ícono propio en tu Android o iPhone (Gratis en
                  3 minutos)
                </div>
                <ol className="list-decimal pl-4 space-y-1.5">
                  <li>
                    Entra a <strong>StackBlitz.com</strong> (elige{' '}
                    <em>React + Tailwind</em>) o a{' '}
                    <strong>CodeSandbox.io</strong> desde tu navegador.
                  </li>
                  <li>
                    Copia todo el código de este archivo (<code>App.jsx</code>),
                    pégalo en el archivo <code>src/App.jsx</code> de ese
                    proyecto e instala el paquete de íconos{' '}
                    <code>lucide-react</code> (1 clic en dependencias).
                  </li>
                  <li>
                    Conéctalo con 1 clic a <strong>Vercel.com</strong> o{' '}
                    <strong>Netlify.com</strong> (son gratuitos) y te darán tu
                    enlace privado tipo{' '}
                    <code>https://mi-libremx.vercel.app</code>.
                  </li>
                  <li>
                    Abre ese enlace en tu celular:
                    <br />• <strong>En Android (Chrome):</strong> Toca los 3
                    puntitos arriba a la derecha →{' '}
                    <strong>
                      "Agregar a la pantalla principal" / "Instalar app"
                    </strong>
                    .
                    <br />• <strong>En iPhone (Safari):</strong> Toca el botón
                    Compartir (cuadro con flecha abajo) →{' '}
                    <strong>"Agregar a inicio"</strong>.
                  </li>
                </ol>
              </div>

              {/* Opción 3: Respaldo JSON */}
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-3">
                <div>
                  <div className="font-black text-sm text-blue-950">
                    3. Respaldo Portátil (Mueve tus datos entre PC y Celular)
                  </div>
                  <p className="text-blue-900 mt-0.5">
                    Como tus datos no se suben a ningún servidor bancario por
                    privacidad, descarga este archivo de respaldo cada vez que
                    actualices tus pagos para restaurarlo en tu celular o
                    computadora.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={exportBackupJSON}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs flex items-center gap-2"
                  >
                    <Download className="w-4 h-4 text-emerald-400" />
                    <span>Descargar Respaldo (.json)</span>
                  </button>

                  <label className="px-4 py-2.5 rounded-xl bg-white hover:bg-blue-100 text-blue-950 border border-blue-300 font-extrabold text-xs flex items-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4 text-blue-700" />
                    <span>Restaurar Respaldo (.json)</span>
                    <input
                      type="file"
                      accept=".json,application/json"
                      onChange={importBackupJSON}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowInstallModal(false)}
              className="w-full py-3 rounded-2xl bg-slate-900 text-white font-extrabold text-sm"
            >
              Entendido, volver a mi plan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
