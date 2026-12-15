<script setup>
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import versions from '../../versions.json';
const { page, frontmatter } = useData();
const current = computed(() => versions.find(v => page.value.relativePath.startsWith(`v/${v.id}/`)));
const latestRelease = computed(() => versions.find(version =>
  version.securityUpdate && version.id.split('-')[1] === current.value?.id.split('-')[1]
));
const slug = computed(() => page.value.relativePath.split('/').at(-1).replace(/\.md$/, ''));
function changeVersion(event) {
  const version = versions.find(v => v.id === event.target.value);
  const target = version.navigation.some(group => group.items.some(p => p.slug === slug.value)) ? slug.value : 'overview';
  window.location.assign(withBase(`/v/${event.target.value}/${target}.html`));
}
</script>
<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <div v-if="current" class="version-banner">
        <div><strong>{{ current.released ? current.label : 'Development documentation' }}</strong><span>{{ current.released ? (current.id.includes('-rc') ? 'Public Preview · not stable' : (current.id.includes('-') ? 'Milestone prerelease' : 'Release snapshot')) : `Unreleased snapshot · source ${current.commit.slice(0, 7)}` }}</span></div>
        <label>Version <select :value="current.id" @change="changeVersion"><option v-for="version in versions" :key="version.id" :value="version.id">{{ version.label }}</option></select></label>
      </div>
      <div v-if="current?.released && latestRelease?.securityUpdate && current.id !== latestRelease.id" class="custom-block warning">
        <p class="custom-block-title">Security maintenance available</p>
        <p>This is a historical documentation snapshot. Use <a :href="withBase(`/v/${latestRelease.id}/dependency-maintenance.html`)">{{ latestRelease.id }} security guidance</a> for current fixes and application upgrade steps. The historical package and source snapshot remain unchanged.</p>
      </div>
      <aside v-if="current?.id === '26.1.4-rc2' && current.nugetPublished && ['overview', 'release-policy', 'getting-started', 'upgrading'].includes(slug)" class="custom-block info" aria-label="RC2 package availability">
        <p>All 13 Caravel packages for <strong>{{ current.id }}</strong> are available on <a href="https://www.nuget.org/profiles/Clinimatix">NuGet</a>. Install <a href="https://www.nuget.org/packages/Clinimatix.Caravel.Bosun/26.1.4-rc2">Bosun</a> and your libraries at this exact version or <a :href="withBase(`/v/${current.id}/release-policy.html#using-a-release-zip`)">use the release ZIP</a>.</p>
      </aside>
      <div v-if="frontmatter.availabilityCorrection" class="custom-block info">
        <p class="custom-block-title">NuGet installation update</p>
        <p>These RC1 packages are now available on nuget.org. Installation guidance reflects a <a :href="`https://github.com/Clinimatix/Caravel/commit/${frontmatter.availabilityCorrection}`">reviewed documentation correction</a>; the release version, API behavior and package payloads are unchanged.</p>
      </div>
      <div v-if="frontmatter.statusCorrection" class="custom-block info">
        <p class="custom-block-title">Release status update</p>
        <p>This page includes a <a :href="`https://github.com/Clinimatix/Caravel/commit/${frontmatter.statusCorrection}`">reviewed correction</a> reflecting package publication. Its release scope and API contracts are unchanged.</p>
      </div>
      <aside v-if="current && slug === 'installer'" class="custom-block warning" aria-label="Bosun installer SDK prerequisite">
        <p class="custom-block-title">Check the SDK before installing Bosun</p>
        <p>In PowerShell 7, run <code>dotnet --version</code> in the directory where you will launch the installer. The installer checks for a stable .NET 10 SDK. You must verify its security patch separately.</p>
        <p>For the December 8, 2026 NuGet fix, select 10.0.116 or later in the 10.0.1xx band, or 10.0.405 or later in the 10.0.4xx band. If you use an affected 10.0.2xx or 10.0.3xx SDK, move to the patched 10.0.4xx band. <a href="https://github.com/dotnet/announcements/issues/548">Microsoft advisory and affected versions</a></p>
        <p>A <code>global.json</code> in this directory or a parent can still select an affected SDK even after you install a patch. Run <code>dotnet --list-sdks</code> to see installed versions. Install the patched SDK if needed, then update the applicable SDK selection or use a directory that selects it. Run <code>dotnet --version</code> again there before continuing.</p>
      </aside>
    </template>
    <template #doc-footer-before>
      <p v-if="current && frontmatter.sourcePath" class="source-link"><a :href="`https://github.com/Clinimatix/Caravel/blob/${current.commit}/${frontmatter.sourcePath}`">View this page’s framework source ↗</a></p>
    </template>
  </DefaultTheme.Layout>
</template>
