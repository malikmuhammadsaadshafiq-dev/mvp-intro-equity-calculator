'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/Card'
import { InputField } from '@/components/InputField'
import { Toast } from '@/components/Toast'
import { cn, formatCurrency, calculateEquityCost, calculateCommissionCost } from '@/lib/utils'

interface Calculation {
  id: string
  founderName: string
  companyName: string
  clientLTV: number
  companyValuation: number
  equityPercent: number
  commissionPercent: number
  equityCost: number
  commissionCost: number
  recommendation: 'equity' | 'commission' | 'neutral'
  date: string
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [calculations, setCalculations] = useState<Calculation[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [userName, setUserName] = useState('Founder')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    founderName: '',
    companyName: '',
    clientLTV: '',
    companyValuation: '',
    equityPercent: '10',
    commissionPercent: '15',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [currentResult, setCurrentResult] = useState<Calculation | null>(null)

  useEffect(() => {
    setLoading(true)
    const initialData: Calculation[] = [
      {
        id: '1',
        founderName: 'Sarah Chen',
        companyName: 'DataFlow Analytics',
        clientLTV: 45000,
        companyValuation: 2000000,
        equityPercent: 10,
        commissionPercent: 15,
        equityCost: 200000,
        commissionCost: 6750,
        recommendation: 'commission',
        date: '2024-03-15',
      },
      {
        id: '2',
        founderName: 'Marcus Johnson',
        companyName: 'CloudSync Pro',
        clientLTV: 120000,
        companyValuation: 5000000,
        equityPercent: 5,
        commissionPercent: 20,
        equityCost: 250000,
        commissionCost: 24000,
        recommendation: 'commission',
        date: '2024-03-14',
      },
      {
        id: '3',
        founderName: 'Emily Rodriguez',
        companyName: 'HealthTrack AI',
        clientLTV: 85000,
        companyValuation: 3500000,
        equityPercent: 15,
        commissionPercent: 12,
        equityCost: 525000,
        commissionCost: 10200,
        recommendation: 'commission',
        date: '2024-03-12',
      },
      {
        id: '4',
        founderName: 'David Kim',
        companyName: 'SecureVault',
        clientLTV: 200000,
        companyValuation: 10000000,
        equityPercent: 2,
        commissionPercent: 18,
        equityCost: 200000,
        commissionCost: 36000,
        recommendation: 'commission',
        date: '2024-03-10',
      },
      {
        id: '5',
        founderName: 'Lisa Thompson',
        companyName: 'EduTech Platform',
        clientLTV: 35000,
        companyValuation: 1500000,
        equityPercent: 20,
        commissionPercent: 10,
        equityCost: 300000,
        commissionCost: 3500,
        recommendation: 'commission',
        date: '2024-03-08',
      },
      {
        id: '6',
        founderName: 'James Wilson',
        companyName: 'FinLedger',
        clientLTV: 150000,
        companyValuation: 8000000,
        equityPercent: 8,
        commissionPercent: 15,
        equityCost: 640000,
        commissionCost: 22500,
        recommendation: 'commission',
        date: '2024-03-05',
      },
      {
        id: '7',
        founderName: 'Anna Petrov',
        companyName: 'GreenEnergy Solutions',
        clientLTV: 95000,
        companyValuation: 4000000,
        equityPercent: 12,
        commissionPercent: 20,
        equityCost: 480000,
        commissionCost: 19000,
        recommendation: 'commission',
        date: '2024-03-01',
      },
      {
        id: '8',
        founderName: 'Michael Brown',
        companyName: 'LogisticsAI',
        clientLTV: 60000,
        companyValuation: 2500000,
        equityPercent: 10,
        commissionPercent: 15,
        equityCost: 250000,
        commissionCost: 9000,
        recommendation: 'commission',
        date: '2024-02-28',
      },
      {
        id: '9',
        founderName: 'Jennifer Lee',
        companyName: 'MedConnect',
        clientLTV: 250000,
        companyValuation: 12000000,
        equityPercent: 3,
        commissionPercent: 25,
        equityCost: 360000,
        commissionCost: 62500,
        recommendation: 'commission',
        date: '2024-02-25',
      },
      {
        id: '10',
        founderName: 'Robert Taylor',
        companyName: 'RetailTech',
        clientLTV: 40000,
        companyValuation: 1800000,
        equityPercent: 15,
        commissionPercent: 10,
        equityCost: 270000,
        commissionCost: 4000,
        recommendation: 'commission',
        date: '2024-02-22',
      },
      {
        id: '11',
        founderName: 'Amanda White',
        companyName: 'CyberShield',
        clientLTV: 180000,
        companyValuation: 9000000,
        equityPercent: 5,
        commissionPercent: 20,
        equityCost: 450000,
        commissionCost: 36000,
        recommendation: 'commission',
        date: '2024-02-20',
      },
      {
        id: '12',
        founderName: 'Christopher Davis',
        companyName: 'AgriTech Systems',
        clientLTV: 70000,
        companyValuation: 3000000,
        equityPercent: 10,
        commissionPercent: 15,
        equityCost: 300000,
        commissionCost: 10500,
        recommendation: 'commission',
        date: '2024-02-18',
      },
    ]
    setCalculations(initialData)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('introEquityCalculations', JSON.stringify(calculations))
    }
  }, [calculations, loading])

  useEffect(() => {
    const saved = localStorage.getItem('introEquityCalculations')
    const savedName = localStorage.getItem('introEquityUserName')
    if (saved && calculations.length === 0) {
      try {
        setCalculations(JSON.parse(saved))
      } catch {}
    }
    if (savedName) {
      setUserName(savedName)
    }
    setLoading(false)
  }, [])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.founderName.trim()) newErrors.founderName = 'Founder name is required'
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required'
    if (!formData.clientLTV || parseFloat(formData.clientLTV) <= 0) {
      newErrors.clientLTV = 'Client LTV must be greater than 0'
    }
    if (!formData.companyValuation || parseFloat(formData.companyValuation) <= 0) {
      newErrors.companyValuation = 'Company valuation must be greater than 0'
    }
    const equity = parseFloat(formData.equityPercent)
    if (isNaN(equity) || equity < 0 || equity > 100) {
      newErrors.equityPercent = 'Equity must be between 0 and 100'
    }
    const commission = parseFloat(formData.commissionPercent)
    if (isNaN(commission) || commission < 0 || commission > 100) {
      newErrors.commissionPercent = 'Commission must be between 0 and 100'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    const ltv = parseFloat(formData.clientLTV)
    const valuation = parseFloat(formData.companyValuation)
    const equity = parseFloat(formData.equityPercent)
    const commission = parseFloat(formData.commissionPercent)

    const equityCost = calculateEquityCost(valuation, equity)
    const commissionCost = calculateCommissionCost(ltv, commission)
    
    let recommendation: 'equity' | 'commission' | 'neutral' = 'neutral'
    if (equityCost < commissionCost) recommendation = 'equity'
    else if (commissionCost < equityCost) recommendation = 'commission'

    const result: Calculation = {
      id: Date.now().toString(),
      founderName: formData.founderName,
      companyName: formData.companyName,
      clientLTV: ltv,
      companyValuation: valuation,
      equityPercent: equity,
      commissionPercent: commission,
      equityCost,
      commissionCost,
      recommendation,
      date: new Date().toISOString().split('T')[0],
    }

    setCurrentResult(result)
    setCalculations(prev => [result, ...prev])
    setToast({ message: 'Calculation saved successfully', type: 'success' })
  }

  const handleDelete = (id: string) => {
    setCalculations(prev => prev.filter(c => c.id !== id))
    setShowDeleteConfirm(null)
    setToast({ message: 'Calculation deleted', type: 'success' })
  }

  const handleExportData = () => {
    const data = JSON.stringify(calculations, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const handleSaveSettings = () => {
    localStorage.setItem('introEquityUserName', userName)
    setToast({ message: 'Settings saved', type: 'success' })
  }

  const filteredCalculations = calculations
    .filter(c => 
      c.founderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.companyName.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'cost') return b.equityCost - a.equityCost
      if (sortBy === 'savings') return (b.equityCost - b.commissionCost) - (a.equityCost - a.commissionCost)
      return 0
    })

  const totalCalculations = calculations.length
  const totalPotentialSavings = calculations.reduce((sum, c) => sum + (c.equityCost - c.commissionCost), 0)
  const avgEquityAsk = calculations.length > 0 
    ? calculations.reduce((sum, c) => sum + c.equityPercent, 0) / calculations.length 
    : 0

  const sensitivityScenarios = currentResult ? [
    { label: 'Conservative (-30%)', valuation: currentResult.companyValuation * 0.7 },
    { label: 'Current', valuation: currentResult.companyValuation },
    { label: 'Optimistic (+50%)', valuation: currentResult.companyValuation * 1.5 },
    { label: 'High Growth (+100%)', valuation: currentResult.companyValuation * 2 },
  ].map(scenario => ({
    ...scenario,
    equityCost: (currentResult.equityPercent / 100) * scenario.valuation,
    commissionCost: currentResult.commissionCost,
  })) : []

  return (
    <div className="aurora-bg">
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="sticky top-0 z-50 h-12 border-b border-border-default bg-bg-base/80 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-sm font-semibold text-text-primary tracking-tight">
                Intro Equity Calculator
              </h1>
              <div className="flex items-center gap-1">
                {['home', 'dashboard', 'settings'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      'px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-150',
                      activeTab === tab 
                        ? 'text-accent bg-accent/10' 
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                    )}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-xs text-text-tertiary">
              {userName}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
          {activeTab === 'home' && (
            <div className="space-y-6 animate-fade-in">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-semibold text-text-primary tracking-tight mb-2">
                  Compare Equity vs Commission
                </h2>
                <p className="text-sm text-text-secondary max-w-prose">
                  Instantly calculate the true cost of giving equity for introductions versus standard commission structures. 
                  Make informed decisions before signing away ownership.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Calculator Form */}
                <Card className="space-y-4">
                  <h3 className="text-sm font-semibold text-text-primary">Deal Parameters</h3>
                  <form onSubmit={handleCalculate} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <InputField
                        label="Founder Name"
                        value={formData.founderName}
                        onChange={(v) => setFormData(prev => ({ ...prev, founderName: v }))}
                        placeholder="e.g., Sarah Chen"
                        error={errors.founderName}
                      />
                      <InputField
                        label="Company Name"
                        value={formData.companyName}
                        onChange={(v) => setFormData(prev => ({ ...prev, companyName: v }))}
                        placeholder="e.g., DataFlow Analytics"
                        error={errors.companyName}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <InputField
                        label="Client LTV ($)"
                        value={formData.clientLTV}
                        onChange={(v) => setFormData(prev => ({ ...prev, clientLTV: v }))}
                        placeholder="e.g., 45000"
                        type="number"
                        error={errors.clientLTV}
                      />
                      <InputField
                        label="Company Valuation ($)"
                        value={formData.companyValuation}
                        onChange={(v) => setFormData(prev => ({ ...prev, companyValuation: v }))}
                        placeholder="e.g., 2000000"
                        type="number"
                        error={errors.companyValuation}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <InputField
                        label="Equity Asked (%)"
                        value={formData.equityPercent}
                        onChange={(v) => setFormData(prev => ({ ...prev, equityPercent: v }))}
                        placeholder="e.g., 10"
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        error={errors.equityPercent}
                      />
                      <InputField
                        label="Commission Rate (%)"
                        value={formData.commissionPercent}
                        onChange={(v) => setFormData(prev => ({ ...prev, commissionPercent: v }))}
                        placeholder="e.g., 15"
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        error={errors.commissionPercent}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full h-8 px-4 bg-accent hover:bg-accent-hover text-black font-semibold text-sm rounded-md transition-colors duration-150 shadow-lg shadow-accent/25"
                    >
                      Calculate Comparison
                    </button>
                  </form>
                </Card>

                {/* Results */}
                {currentResult ? (
                  <Card className="space-y-4">
                    <h3 className="text-sm font-semibold text-text-primary">Cost Analysis</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center py-2 border-b border-border-default">
                        <span className="text-sm text-text-secondary">Equity Cost</span>
                        <span className="text-lg font-semibold text-error font-mono">
                          {formatCurrency(currentResult.equityCost)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-border-default">
                        <span className="text-sm text-text-secondary">Commission Cost</span>
                        <span className="text-lg font-semibold text-success font-mono">
                          {formatCurrency(currentResult.commissionCost)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-sm text-text-secondary">Potential Savings</span>
                        <span className="text-lg font-semibold text-accent font-mono">
                          {formatCurrency(currentResult.equityCost - currentResult.commissionCost)}
                        </span>
                      </div>
                    </div>
                    
                    <div className={cn(
                      'p-3 rounded-md text-sm',
                      currentResult.recommendation === 'commission' ? 'bg-success/10 text-success' :
                      currentResult.recommendation === 'equity' ? 'bg-error/10 text-error' :
                      'bg-warning/10 text-warning'
                    )}>
                      <strong>Recommendation:</strong> {' '}
                      {currentResult.recommendation === 'commission' 
                        ? 'Pay commission. Equity is 10-50x more expensive in most scenarios.'
                        : currentResult.recommendation === 'equity'
                        ? 'Consider equity only if this is a strategic partnership with ongoing value.'
                        : 'Costs are comparable. Negotiate based on relationship value.'}
                    </div>

                    <button
                      onClick={() => {
                        const text = `Deal Analysis for ${currentResult.companyName}:\nEquity Cost: ${formatCurrency(currentResult.equityCost)}\nCommission Cost: ${formatCurrency(currentResult.commissionCost)}\nSavings: ${formatCurrency(currentResult.equityCost - currentResult.commissionCost)}`
                        navigator.clipboard.writeText(text)
                        setToast({ message: 'Results copied to clipboard', type: 'success' })
                      }}
                      className="w-full h-8 px-4 border border-border-default hover:border-border-strong text-text-primary font-medium text-sm rounded-md transition-colors duration-150"
                    >
                      Share Results
                    </button>
                  </Card>
                ) : (
                  <Card className="flex flex-col items-center justify-center h-full min-h-[300px] text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-bg-overlay flex items-center justify-center text-text-tertiary">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-sm text-text-secondary">Enter deal parameters to see comparison</p>
                  </Card>
                )}
              </div>

              {/* Sensitivity Analysis */}
              {currentResult && (
                <Card className="space-y-4">
                  <h3 className="text-sm font-semibold text-text-primary">Sensitivity Analysis: Valuation Scenarios</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border-default">
                          <th className="text-left py-2 px-2 text-text-secondary font-medium">Scenario</th>
                          <th className="text-right py-2 px-2 text-text-secondary font-medium">Valuation</th>
                          <th className="text-right py-2 px-2 text-text-secondary font-medium">Equity Cost</th>
                          <th className="text-right py-2 px-2 text-text-secondary font-medium">Commission</th>
                          <th className="text-right py-2 px-2 text-text-secondary font-medium">Difference</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sensitivityScenarios.map((scenario, idx) => (
                          <tr key={idx} className="border-b border-border-default/50 last:border-0 hover:bg-bg-hover">
                            <td className="py-2 px-2 text-text-primary">{scenario.label}</td>
                            <td className="py-2 px-2 text-right text-text-secondary font-mono">
                              {formatCurrency(scenario.valuation)}
                            </td>
                            <td className="py-2 px-2 text-right text-error font-mono">
                              {formatCurrency(scenario.equityCost)}
                            </td>
                            <td className="py-2 px-2 text-right text-success font-mono">
                              {formatCurrency(scenario.commissionCost)}
                            </td>
                            <td className={cn(
                              'py-2 px-2 text-right font-mono font-medium',
                              scenario.equityCost > scenario.commissionCost ? 'text-accent' : 'text-success'
                            )}>
                              {formatCurrency(scenario.equityCost - scenario.commissionCost)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )}
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-text-primary tracking-tight">Deal History</h2>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search deals..."
                    className="h-8 px-3 text-sm bg-transparent border border-border-default rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
                  />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="h-8 px-2 text-sm bg-bg-raised border border-border-default rounded-md text-text-primary focus:outline-none focus:border-accent"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="cost">Sort by Equity Cost</option>
                    <option value="savings">Sort by Savings</option>
                  </select>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card>
                  <div className="text-2xl font-semibold text-text-primary font-mono">{totalCalculations}</div>
                  <div className="text-xs text-text-secondary mt-1">Total Deals Analyzed</div>
                </Card>
                <Card>
                  <div className="text-2xl font-semibold text-accent font-mono">{formatCurrency(totalPotentialSavings)}</div>
                  <div className="text-xs text-text-secondary mt-1">Total Potential Savings</div>
                </Card>
                <Card>
                  <div className="text-2xl font-semibold text-text-primary font-mono">{avgEquityAsk.toFixed(1)}%</div>
                  <div className="text-xs text-text-secondary mt-1">Average Equity Ask</div>
                </Card>
              </div>

              {/* Calculations List */}
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="h-32 skeleton" />
                  ))}
                </div>
              ) : filteredCalculations.length === 0 ? (
                <Card className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-bg-overlay flex items-center justify-center text-text-tertiary mb-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <p className="text-sm text-text-secondary mb-2">No calculations found</p>
                  <button
                    onClick={() => setActiveTab('home')}
                    className="text-sm text-accent hover:text-accent-hover font-medium"
                  >
                    Create your first calculation
                  </button>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredCalculations.map((calc) => (
                    <Card key={calc.id} className="relative group">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="text-sm font-semibold text-text-primary">{calc.companyName}</h4>
                          <p className="text-xs text-text-secondary">{calc.founderName}</p>
                        </div>
                        <button
                          onClick={() => setShowDeleteConfirm(calc.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-text-tertiary hover:text-error transition-opacity duration-150"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                      
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Equity Cost:</span>
                          <span className="text-error font-mono">{formatCurrency(calc.equityCost)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Commission:</span>
                          <span className="text-success font-mono">{formatCurrency(calc.commissionCost)}</span>
                        </div>
                        <div className="flex justify-between pt-1 border-t border-border-default mt-2">
                          <span className="text-text-secondary">Savings:</span>
                          <span className="text-accent font-mono font-medium">
                            {formatCurrency(calc.equityCost - calc.commissionCost)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="mt-3 text-xs text-text-tertiary">
                        {calc.date}
                      </div>

                      {showDeleteConfirm === calc.id && (
                        <div className="absolute inset-0 bg-bg-overlay/95 rounded-lg flex flex-col items-center justify-center gap-2 animate-fade-in">
                          <p className="text-xs text-text-secondary">Delete this calculation?</p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleDelete(calc.id)}
                              className="px-3 py-1 text-xs bg-error text-white rounded-md hover:bg-error/90"
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => setShowDeleteConfirm(null)}
                              className="px-3 py-1 text-xs border border-border-default rounded-md hover:bg-bg-hover"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-xl space-y-6 animate-fade-in">
              <h2 className="text-xl font-semibold text-text-primary tracking-tight">Settings</h2>
              
              <Card className="space-y-4">
                <h3 className="text-sm font-semibold text-text-primary">Profile</h3>
                <div className="space-y-3">
                  <InputField
                    label="Display Name"
                    value={userName}
                    onChange={setUserName}
                    placeholder="e.g., Alex Founder"
                  />
                </div>
                <button
                  onClick={handleSaveSettings}
                  className="h-8 px-4 bg-accent hover:bg-accent-hover text-black font-semibold text-sm rounded-md transition-colors duration-150"
                >
                  Save Changes
                </button>
              </Card>

              <Card className="space-y-4">
                <h3 className="text-sm font-semibold text-text-primary">Data Management</h3>
                <p className="text-sm text-text-secondary">
                  Export all your calculation history as JSON for backup or analysis in other tools.
                </p>
                <button
                  onClick={handleExportData}
                  className="h-8 px-4 border border-border-default hover:border-border-strong text-text-primary font-medium text-sm rounded-md transition-colors duration-150"
                >
                  Export Data to Clipboard
                </button>
              </Card>

              <Card className="space-y-4">
                <h3 className="text-sm font-semibold text-text-primary">About</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Intro Equity Calculator helps founders make informed decisions when negotiating partnership terms. 
                  Compare the long-term cost of equity dilution against immediate commission payments.
                </p>
                <p className="text-xs text-text-tertiary">
                  Inspired by community feedback from startup founders navigating introduction negotiations.
                </p>
              </Card>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-border-default py-4 px-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-text-tertiary">
            <span>Inspired by community feedback</span>
            <span>© 2024 Intro Equity Calculator</span>
          </div>
        </footer>

        {/* Toast */}
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    </div>
  )
}