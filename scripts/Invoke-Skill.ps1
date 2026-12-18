<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-tiktok-creative-testing-matrix.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-tiktok-creative-testing-matrix'
)

$ErrorActionPreference = 'Stop'
$SkillId = '330'
$SkillSlug = 'gro-tiktok-creative-testing-matrix'
$RepoUrl = 'https://github.com/vbc-official/gro-tiktok-creative-testing-matrix.git'

$RequiredInputs = @(
    @{ Field = 'Creative Performance Metrics'; Detail = '2-second view rate, 6-second view rate, average watch time, CTR, CVR, and CPA by video ID.' },
    @{ Field = 'Product Angles & Objections'; Detail = 'Top 3-5 customer pain points, desired outcomes, and purchase objections.' },
    @{ Field = 'Production Capacity'; Detail = 'Weekly volume of creator UGC videos, internal shoots, or modular edits available.' },
    @{ Field = 'Spark Ad Authorization Codes'; Detail = 'Active TikTok post authorization codes from brand or creator handles.' }
)
$Checklist = @(
    'Monthly Angle x Hook creative testing matrix spreadsheet.',
    'TikTok 9:16 safe-zone and modular brief template for creators.',
    'Diagnostic scorecard ranking active videos by Hook Rate, Hold Rate, CTR, and CPA.',
    'Spark Ad scaling checklist with comment moderation SOP.'
)

$WorkflowSteps = @(
    @{ Step = 'Build the Angle x Hook Testing Matrix'; Actions = @('Define 3 core messaging angles (e.g., Problem-Agitation, Social Proof/Unboxing, Comparison/Us-vs-Them).', 'Pair each angle with 3 distinct 2-second visual/verbal hooks to create a 9-variation test matrix.') },
    @{ Step = 'Isolate Creative Tests in Dedicated Ad Groups'; Actions = @('Run broad targeting (geo, age, language only) in a dedicated Testing Campaign with even budget distribution.', 'Limit each test ad group to 3-5 variations and run for 48-72 hours or 1.5x Target CPA spend.') },
    @{ Step = 'Diagnose Funnel Drop-Off by Video Second'; Actions = @('Check 2-second and 6-second retention rates to separate weak hooks from weak body storytelling.', 'Check CTR vs. Landing Page CVR to verify whether the ad over-promises or mismatches the landing page.') },
    @{ Step = 'Iterate Winners Modularly'; Actions = @('Take the winning body/offer and pair it with 3 new opening hooks, captions, or trending native audio tracks.', 'Retire losers decisively; never leave fatigued creatives draining budget.') },
    @{ Step = 'Graduate Winners to Spark Ad Scaling'; Actions = @('Promote top-performing creator or brand organic posts as Spark Ads inside a separate Scaling Campaign.', 'Monitor comment sentiment daily and pin high-trust social proof replies or FAQ responses.') }
)
$Rules = @(
    'Thumbstop / 2s Hook Rate Target: >= 30% of impressions.',
    '6s Hold Rate Target: >= 12-15% of impressions (or >= 40% of 2s viewers).',
    'Creative Refresh Cadence: Ship 3-5 new hooks/variants per week for every $5k-$10k/week in spend.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Rapid TikTok Ads Creative Testing Matrix and Spark Ad Scaling'
            Category = 'Growth, Paid Ads & CRO'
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
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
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
