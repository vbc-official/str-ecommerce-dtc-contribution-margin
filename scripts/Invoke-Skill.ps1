<#
.SYNOPSIS
PowerShell runner for standalone skill repository str-ecommerce-dtc-contribution-margin.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/str-ecommerce-dtc-contribution-margin'
)

$ErrorActionPreference = 'Stop'
$SkillId = '387'
$SkillSlug = 'str-ecommerce-dtc-contribution-margin'
$RepoUrl = 'https://github.com/vbc-official/str-ecommerce-dtc-contribution-margin.git'

$RequiredInputs = @(
    @{ Field = 'Order & AOV Data'; Detail = 'Gross sales, discounts, refunds/returns %, and Average Order Value (AOV).' },
    @{ Field = 'Landed COGS & Fulfillment'; Detail = 'Product manufacturing, freight/duties, pick-pack labor, packaging, and outbound shipping.' },
    @{ Field = 'Payment & Platform Fees'; Detail = 'Gateway fees (e.g., 2.9% + $0.30), Shopify/marketplace commissions, and 3PL storage.' },
    @{ Field = 'Ad Spend & Repeat Rate'; Detail = 'Total paid media spend, agency fees, and 60/90/180-day repeat purchase rates.' }
)
$Checklist = @(
    'Order-level CM1, CM2, and CM3 waterfall model',
    'Breakeven ROAS and target MER guardrail table',
    'First-order vs 90/180-day cohort payback analysis',
    'AOV, bundle, and shipping-threshold margin optimization recommendations'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Direct-to-Consumer (DTC) Ecommerce Unit Economics and Contribution Margin'
            Category = 'Startup, SaaS & Business Finance'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
