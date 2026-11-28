// Re-export framework types for app usage
export type {
    AppDefinition,
    AppContributions,
    LayoutDescriptor,
    ReleaseEntry,
    ReleaseHistory,
    RenderDescriptor,
} from '../core/apploader';
export type { ResolvedDependencyInfo, ResolvedDependencyMap } from '../core/resolved-package-info';
export type { LicenseAttributionOptions } from '../core/license-attribution';
export type { 
    Command,
    CommandGrant,
    Parameter, 
    Variable, 
    LLMOptions,
    CommandPrompt,
    ExecutionContext,
    ExecuteParams,
    Handler,
    Commands,
    CommandStack,
    CommandRegistry
} from '../core/commandregistry';
export type { Extension } from '../core/extensionregistry';
export type {
    Contribution,
    IconContribution,
    CommandContribution,
    HTMLContribution,
    TabContribution,
    LayoutContribution,
    ContributionChangeEvent
} from '../core/contributionregistry';
export type {
    Resource,
    WorkspaceService,
    WorkspaceContribution
} from '../core/filesys';
export type {
    EditorInput,
    EditorContentProvider
} from '../core/editorregistry';
export type {
    LogLevel
} from '../core/logger';
export type {
    NavigableDialogAction,
    FilebrowserDialogMode,
    FilebrowserDialogState,
    FormDialogField,
    FormDialogFieldType,
    FormDialogOptions,
} from '../dialogs';
export type {
    TreeNode,
    TreeContribution
} from '../core/tree-utils';
export type {
    ProgressMonitor
} from '../core/taskservice';

