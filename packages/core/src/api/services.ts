// Re-export framework services for app usage
export { appLoaderService } from '../core/apploader';
export {
    commandRegistry,
    CommandStack,
    registerAll,
    CommandRegistry,
    TOPIC_COMMAND_REGISTERED,
    COMMAND_TAG_SHELL,
    commandHasTag,
    describeShellCommands,
    describeShellCommandSchemas,
    describeAllCommandSchemas,
} from '../core/commandregistry';
export { resolveWorkspacePath, explicitWorkspacePath, stripWorkspacePath, namesWorkspaceRoot } from '../commands/shell-path';
export { askChoice, askText, askYes } from '../commands/prompt';
export { contributionRegistry, TOPIC_CONTRIBUTEIONS_CHANGED } from '../core/contributionregistry';
export { extensionRegistry } from '../core/extensionregistry';
export {
    workspaceService,
    File,
    StringFile,
    Directory,
    FileContentType,
    WorkspaceService,
    TOPIC_WORKSPACE_CHANGED,
    TOPIC_WORKSPACE_CONNECTED,
    CompositeDirectory,
    FileSysDirHandleResource,
    IN_MEMORY_ROOT_NAME,
    IN_MEMORY_CONTRIBUTION_TYPE,
    MemoryRootDirectory,
    MemoryMountDirectory,
    getInMemoryRoot,
    setInMemoryMountProjection,
    getInMemoryMountProjection,
    createIndexedDbRoot,
} from '../core/filesys';
export type {
    FileContentsOptions,
    GetResourceOptions,
    MemoryLiveContents,
    InMemoryMountProjection,
} from '../core/filesys';
export { editorRegistry, type EditorInput } from '../core/editorregistry';
export { 
    activePartSignal,
    activeEditorSignal,
    partDirtySignal,
    activeTasksSignal,
    activeSelectionSignal,
    perspectiveSwitchedSignal,
    EMPTY_SIGNALPORT
} from '../core/appstate';
export { 
    createLogger,
    setLogLevel,
    type LogLevel,
    type Logger,
    default as logger
} from '../core/logger';
export { rootContext, uiContext, type DependencyContext } from '../core/di';
export {
    appSettings,
    TOPIC_SETTINGS_CHANGED,
    type SettingsJsonSchema,
    type SettingsCategoryInfo,
} from '../core/settingsservice';
export { dialogService } from '../core/dialogservice';
export {
    floatingPanelService,
    FLOATING_PANEL_CONTRIBUTION_TARGET,
    type FloatingPanelContribution,
} from '../core/floatingpanelservice';
export { 
    infoDialog,
    navigableInfoDialog,
    confirmDialog,
    promptDialog,
    formDialog,
    formDialogRequired,
    validateFormDialogFields,
    filebrowserDialog,
    versionInfoDialog,
    type NavigableDialogAction,
    type FormDialogField,
    type FormDialogFieldType,
    type FormDialogOptions,
} from '../dialogs';
export { 
    toastInfo,
    toastError,
    toastWarning,
    enterToastQuiet,
    listToasts,
    toastCounts,
    clearToasts,
    type ToastEntry,
    type ToastState,
    type ToastVariant,
} from '../core/toast';
export { taskService } from '../core/taskservice';
export { runJavaScriptCode } from '../commands/js';
export { createJsRuntime, type JsRuntime } from '../core/js-runtime';
export { publish, subscribe, unsubscribe } from '../core/events';
export { configureFramework, getFrameworkConfig } from '../core/config';
export { treeNodeComparator } from '../core/tree-utils';
export type { TreeContribution, TreeNode } from '../core/tree-utils';
export { watchSignal } from '../core/signals';
export { persistenceService } from '../core/persistenceservice';
export { esmShService } from '../core/esmsh-service';
export type { EsmShSource, EsmShOptions } from '../core/esmsh-service';
export { i18n, createLazyLabel } from '../core/i18n';
export {
    contributionTargetMappingRegistry,
    overrideContributionTargets,
    applyConfigNameRemaps,
    listContributionNameRemaps
} from '../core/contribution-mapping';
export { parseIconSpec, icon } from '../core/icon-utils';
export type { ParsedIconSpec, IconOptions } from '../core/icon-utils';
export {
    renderDropdownItem,
    renderDropdownContributions,
    renderDropdownSubmenu,
    renderDropdownContribution,
    renderCommandContribution,
    handleDropdownWaSelect,
} from '../core/dropdown-item';
export type { DropdownItemOptions, ReactiveBoolean } from '../core/dropdown-item';
export type { LayoutPanelVisibility } from '../core/layout-panels';
export {
    DEFAULT_LAYOUT_PANEL_VISIBILITY,
    LAYOUT_PANEL_OPTIONS,
    LAYOUT_PANEL_SETTINGS_KEY,
    LEGACY_PREFERRED_LAYOUT_KEY,
    findStandardLayout,
    layoutIdToPanelVisibility,
    resolveInitialPanelVisibilityFromApp,
    resolveStoredPanelVisibility,
} from '../core/layout-panels';
export { sanitizeHtml, parseMarkdownHtml } from '../core/markdown-html';
export { registerLicenseAttribution } from '../core/license-attribution';
export type { LicenseAttributionOptions } from '../core/license-attribution';

