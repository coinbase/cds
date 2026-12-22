import type React from 'react';
import type { SharedInputProps } from '@coinbase/cds-common/types/InputBaseProps';
import type { SharedAccessibilityProps } from '@coinbase/cds-common/types/SharedAccessibilityProps';

import type { CellBaseProps } from '../../cells/Cell';
import type { CellAccessoryProps } from '../../cells/CellAccessory';
import type { InputStackBaseProps } from '../../controls/InputStack';
import type { AriaHasPopupType } from '../../hooks/useA11yControlledVisibility';
import type { BoxDefaultElement, BoxProps } from '../../layout/Box';
import type { InteractableBlendStyles } from '../../system/Interactable';
import type { PressableDefaultElement, PressableProps } from '../../system/Pressable';

export type SelectType = 'single' | 'multi';

/**
 * T-shirt size scale for the Select control. The Figma Select component set exposes
 * three sizes (`s | m | l`); there is intentionally no `xs`.
 */
export type SelectSize = 's' | 'm' | 'l';

/** Size the Select control resolves to when neither `size` nor the deprecated `compact` is set. */
export const defaultSelectSize: SelectSize = 'l';

/**
 * Configuration for a single option in the Select component
 */
export type SelectOption<SelectOptionValue extends string = string> = {
  /** The value associated with this option */
  value: SelectOptionValue | null;
  /** The label displayed for the option */
  label?: React.ReactNode;
  /** Additional description text shown below the label */
  description?: React.ReactNode;
  /** Whether this option is disabled and cannot be selected */
  disabled?: boolean;
};

/**
 * Props for individual option components within the Select dropdown
 */
export type SelectOptionProps<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = SelectOption<SelectOptionValue> &
  Pick<CellBaseProps, 'accessory' | 'media' | 'end' | 'background'> &
  Omit<PressableProps<PressableDefaultElement>, 'value' | 'type' | 'onClick'> & {
    /** Click handler for the option */
    onClick?: (value: SelectOptionValue | null) => void;
    /** Whether this is for single or multi-select */
    type?: Type;
    /** Whether this option is currently selected */
    selected?: boolean;
    /** Whether the option is in an indeterminate state (for multi-select) */
    indeterminate?: boolean;
    /** Whether to allow multiline text in the option */
    multiline?: boolean;
    /** ARIA role for the option element */
    accessibilityRole?: string;
    /** Whether to use compact styling for the option */
    compact?: boolean;
    /** Inline styles for the option element */
    style?: React.CSSProperties;
    /** Custom styles for individual elements of the option */
    styles?: {
      /** Option cell element */
      optionCell?: React.CSSProperties;
      /** Option content wrapper */
      optionContent?: React.CSSProperties;
      /** Option label element */
      optionLabel?: React.CSSProperties;
      /** Option description element */
      optionDescription?: React.CSSProperties;
      /** Select all divider element */
      selectAllDivider?: React.CSSProperties;
    };
    /** CSS class name for the option */
    className?: string;
    /** Custom class names for individual elements of the option */
    classNames?: {
      /** Option cell element */
      optionCell?: string;
      /** Option content wrapper */
      optionContent?: string;
      /** Option label element */
      optionLabel?: string;
      /** Option description element */
      optionDescription?: string;
      /** Select all divider element */
      selectAllDivider?: string;
    };
  };

export type SelectOptionComponent<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = React.FC<
  SelectOptionProps<Type, SelectOptionValue> & {
    ref?: React.Ref<HTMLButtonElement>;
  }
>;

/**
 * Custom UI to render for an option in the Select component options array
 */
export type SelectOptionCustomUI<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = Pick<SelectOptionProps<Type>, 'accessory' | 'media' | 'end'> & {
  /** Custom component to render the option */
  Component?: SelectOptionComponent<Type, SelectOptionValue>;
};

/**
 * Configuration for a group of options in the Select component
 */
export type SelectOptionGroup<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = {
  /** The label displayed for the group header */
  label: string;
  /** The options within this group */
  options: (SelectOption<SelectOptionValue> & SelectOptionCustomUI<Type, SelectOptionValue>)[];
  /** Whether this group is disabled */
  disabled?: boolean;
};

/**
 * Props for the option group component in the Select dropdown
 */
export type SelectOptionGroupProps<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = {
  /** The label for this group */
  label: string;
  /** The options within this group */
  options: (SelectOption<SelectOptionValue> & SelectOptionCustomUI<Type, SelectOptionValue>)[];
  /** Component to render individual options */
  SelectOptionComponent: SelectOptionComponent<Type, SelectOptionValue>;
  /** Current selected value(s) */
  value: Type extends 'multi' ? SelectOptionValue[] : SelectOptionValue | null;
  /** Handler for option selection */
  onChange: (
    value: Type extends 'multi'
      ? SelectOptionValue | SelectOptionValue[] | null
      : SelectOptionValue | null,
  ) => void;
  /** Function to update the dropdown open state */
  setOpen: (open: boolean | ((open: boolean) => boolean)) => void;
  /** Whether this is for single or multi-select */
  type?: Type;
  /** Accessibility role for options */
  accessibilityRole?: string;
  /** Accessory element to display with options */
  accessory?: React.ReactElement<CellAccessoryProps>;
  /** Media element to display with options */
  media?: React.ReactElement;
  /** End element to display with options */
  end?: React.ReactNode;
  /** Whether the dropdown is disabled */
  disabled?: boolean;
  /** Whether the options should be compact */
  compact?: boolean;
  /** Custom styles for individual elements of the option group */
  styles?: {
    /** Option group element */
    optionGroup?: React.CSSProperties;
    /** Option element */
    option?: React.CSSProperties;
    /** Option blend styles for interactivity */
    optionBlendStyles?: InteractableBlendStyles;
    /** Option cell element */
    optionCell?: React.CSSProperties;
    /** Option content wrapper */
    optionContent?: React.CSSProperties;
    /** Option label element */
    optionLabel?: React.CSSProperties;
    /** Option description element */
    optionDescription?: React.CSSProperties;
    /** Select all divider element */
    selectAllDivider?: React.CSSProperties;
  };
  /** Custom class names for individual elements of the option group */
  classNames?: {
    /** Option group element */
    optionGroup?: string;
    /** Option element */
    option?: string;
    /** Option cell element */
    optionCell?: string;
    /** Option content wrapper */
    optionContent?: string;
    /** Option label element */
    optionLabel?: string;
    /** Option description element */
    optionDescription?: string;
    /** Select all divider element */
    selectAllDivider?: string;
  };
};

export type SelectOptionGroupComponent<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = React.FC<SelectOptionGroupProps<Type, SelectOptionValue>>;

/**
 * Custom UI to render for an option group in the Select component options array
 */
export type SelectOptionGroupCustomUI<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = {
  /** Custom component to render the option group */
  Component?: SelectOptionGroupComponent<Type, SelectOptionValue>;
};

/**
 * Array of options for the Select component. Can be individual options or groups with `label` and `options`
 */
export type SelectOptionList<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = (
  | (SelectOption<SelectOptionValue> & SelectOptionCustomUI<Type, SelectOptionValue>)
  | (SelectOptionGroup<Type, SelectOptionValue> &
      SelectOptionGroupCustomUI<Type, SelectOptionValue>)
)[];

/**
 * Type guard to check if an option is a group
 */
export function isSelectOptionGroup<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
>(
  option:
    | (SelectOption<SelectOptionValue> & SelectOptionCustomUI<Type, SelectOptionValue>)
    | (SelectOptionGroup<Type, SelectOptionValue> &
        SelectOptionGroupCustomUI<Type, SelectOptionValue>),
): option is SelectOptionGroup<Type, SelectOptionValue> &
  SelectOptionGroupCustomUI<Type, SelectOptionValue> {
  return 'options' in option && Array.isArray(option.options) && 'label' in option;
}

export type SelectEmptyDropdownContentProps = {
  label: string;
  /** Custom styles for individual elements of the empty dropdown content */
  styles?: {
    /** Empty contents container element */
    emptyContentsContainer?: React.CSSProperties;
    /** Empty contents text element */
    emptyContentsText?: React.CSSProperties;
  };
  /** Custom class names for individual elements of the empty dropdown content */
  classNames?: {
    /** Empty contents container element */
    emptyContentsContainer?: string;
    /** Empty contents text element */
    emptyContentsText?: string;
  };
};

export type SelectEmptyDropdownContentComponent = React.FC<SelectEmptyDropdownContentProps>;

type SelectState<Type extends SelectType = 'single', SelectOptionValue extends string = string> = {
  value: Type extends 'multi' ? SelectOptionValue[] : SelectOptionValue | null;
  onChange: (
    value: Type extends 'multi'
      ? SelectOptionValue | SelectOptionValue[] | null
      : SelectOptionValue | null,
  ) => void;
};

/**
 * Props for the dropdown component that contains the list of options
 */
export type SelectDropdownProps<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = SelectState<Type, SelectOptionValue> &
  Pick<SharedAccessibilityProps, 'accessibilityLabel'> &
  Omit<BoxProps<BoxDefaultElement>, 'onChange'> &
  Pick<SelectOptionProps<Type>, 'accessory' | 'media' | 'end'> & {
    /** Whether this is for single or multi-select */
    type?: Type;
    /** Array of options with their configuration and optional custom components. Can be individual options or groups with `label` and `options` */
    options: SelectOptionList<Type, SelectOptionValue>;
    /** Whether the dropdown is currently open */
    open: boolean;
    /** Function to update the dropdown open state */
    setOpen: (open: boolean | ((open: boolean) => boolean)) => void;
    /** Label displayed above the dropdown */
    label?: React.ReactNode;
    /** Maximum height of the dropdown container
     * @default 252
     */
    maxHeight?: number;
    /** Background color token for the dropdown panel surface. */
    panelBackground?: BoxProps<BoxDefaultElement>['background'];
    /** Border radius token for the dropdown panel surface.
     * @default 400
     */
    panelBorderRadius?: BoxProps<BoxDefaultElement>['borderRadius'];
    /** Whether the dropdown is disabled */
    disabled?: boolean;
    /** Label for the "Select All" option in multi-select mode */
    selectAllLabel?: string;
    /** Label displayed when there are no options available */
    emptyOptionsLabel?: string;
    /** Label for the "Clear All" option in multi-select mode */
    clearAllLabel?: string;
    /** Whether to hide the "Select All" option in multi-select mode */
    hideSelectAll?: boolean;
    /** Reference to the control element for positioning */
    controlRef: React.MutableRefObject<HTMLElement | null>;
    /** Optional header content to render at the top of the dropdown */
    header?: React.ReactNode;
    /** Optional footer content to render at the bottom of the dropdown */
    footer?: React.ReactNode;
    /** Inline styles for the dropdown element */
    style?: React.CSSProperties;
    /** Custom styles for individual elements of the dropdown */
    styles?: {
      /** Dropdown root container element */
      root?: React.CSSProperties;
      /** Option element */
      option?: React.CSSProperties;
      /** Option blend styles for interactivity */
      optionBlendStyles?: InteractableBlendStyles;
      /** Option cell element */
      optionCell?: React.CSSProperties;
      /** Option content wrapper */
      optionContent?: React.CSSProperties;
      /** Option label element */
      optionLabel?: React.CSSProperties;
      /** Option description element */
      optionDescription?: React.CSSProperties;
      /** Select all divider element */
      selectAllDivider?: React.CSSProperties;
      /** Empty contents container element */
      emptyContentsContainer?: React.CSSProperties;
      /** Empty contents text element */
      emptyContentsText?: React.CSSProperties;
      /** Option group element */
      optionGroup?: React.CSSProperties;
    };
    /** CSS class name for the dropdown */
    className?: string;
    /** Custom class names for individual elements of the dropdown */
    classNames?: {
      /** Dropdown root container element */
      root?: string;
      /** Option element */
      option?: string;
      /** Option cell element */
      optionCell?: string;
      /** Option content wrapper */
      optionContent?: string;
      /** Option label element */
      optionLabel?: string;
      /** Option description element */
      optionDescription?: string;
      /** Select all divider element */
      selectAllDivider?: string;
      /** Empty contents container element */
      emptyContentsContainer?: string;
      /** Empty contents text element */
      emptyContentsText?: string;
      /** Option group element */
      optionGroup?: string;
    };
    // Unlike the control, the dropdown deliberately keeps a binary density toggle instead of
    // adopting the t-shirt `size` scale for now: option rows only have two densities, so a third
    // step would be meaningless. `Select` owns the translation, deriving this from its own
    // resolved size (`size === 's'`), so consumers set `size` on `Select` and never set this
    // directly. Revisit if option rows ever need per-size spacing.
    /** Whether to use compact styling for the dropdown */
    compact?: boolean;
    /** Custom component to render individual options */
    SelectOptionComponent?: SelectOptionComponent<Type, SelectOptionValue>;
    /** Custom component to render the "Select All" option */
    SelectAllOptionComponent?: SelectOptionComponent<Type, SelectOptionValue>;
    /** Custom component to render when no options are available */
    SelectEmptyDropdownContentsComponent?: SelectEmptyDropdownContentComponent;
    /** Custom component to render group headers */
    SelectOptionGroupComponent?: SelectOptionGroupComponent<Type, SelectOptionValue>;
    /** Accessibility roles for dropdown and option elements */
    accessibilityRoles?: {
      /** ARIA role for the dropdown element */
      dropdown?: AriaHasPopupType;
      /** ARIA role for option elements */
      option?: string;
    };
  };

export type SelectDropdownComponent<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = React.FC<
  SelectDropdownProps<Type, SelectOptionValue> & {
    ref?: React.Ref<HTMLElement>;
  }
>;

/**
 * Props for the select control component (the clickable input that opens the dropdown)
 */
export type SelectControlProps<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = Pick<SharedAccessibilityProps, 'accessibilityLabel'> &
  Omit<BoxProps<BoxDefaultElement>, 'borderWidth' | 'onChange'> &
  Pick<
    InputStackBaseProps,
    'disabled' | 'startNode' | 'variant' | 'labelVariant' | 'testID' | 'endNode' | 'borderRadius'
  > &
  Pick<SharedInputProps, 'labelColor' | 'labelFont' | 'readOnly'> &
  SelectState<Type, SelectOptionValue> & {
    /**
     * Alignment of the value node.
     * @default 'start'
     */
    align?: 'start' | 'center' | 'end';
    /**
     * Determines if the control should have a default border.
     * @note focusedBorderWidth on the control still shows a border when focused by default.
     * @default true
     */
    bordered?: boolean;
    /**
     * Width of the border.
     * @default 100 when bordered is true, 0 otherwise
     */
    borderWidth?: InputStackBaseProps['borderWidth'];
    /**
     * Additional border width when focused.
     * @default 200 when bordered is false, otherwise equals borderWidth
     */
    focusedBorderWidth?: InputStackBaseProps['focusedBorderWidth'];
    /**
     * Background of the input.
     * @default 'bgSecondary' when readOnly and not disabled, 'bg' otherwise
     */
    inputBackground?: InputStackBaseProps['inputBackground'];
    /** Array of options to display in the select dropdown. Can be individual options or groups with `label` and `options` */
    options: SelectOptionList<Type, SelectOptionValue>;
    /** Label displayed above the control */
    label?: React.ReactNode;
    /** Placeholder text displayed when no option is selected */
    placeholder?: React.ReactNode;
    /** Helper text displayed below the select */
    helperText?: React.ReactNode;
    /** Content node displayed below the selected values */
    contentNode?: React.ReactNode;
    /** Whether this is for single or multi-select */
    type?: Type;
    /** Whether the dropdown is currently open */
    open: boolean;
    /** Function to update the dropdown open state */
    setOpen: (open: boolean | ((open: boolean) => boolean)) => void;
    /** Maximum number of selected options to show before truncating */
    maxSelectedOptionsToShow?: number;
    /** Label to show for showcasing count of hidden selected options */
    hiddenSelectedOptionsLabel?: string;
    /** Accessibility label for each chip in a multi-select */
    removeSelectedOptionAccessibilityLabel?: string;
    /** Blend styles for control interactivity */
    blendStyles?: InteractableBlendStyles;
    /** ARIA haspopup attribute value */
    ariaHaspopup?: AriaHasPopupType;
    /**
     * Whether to use compact styling for the control.
     * @deprecated Use `size="s"` instead. This will be removed in a future major release.
     * @deprecationExpectedRemoval v11
     */
    compact?: boolean;
    /**
     * Set the size of the select input.
     * @default l
     */
    size?: SelectSize;
    /** Inline styles for the control element */
    style?: React.CSSProperties;
    /** Custom styles for individual elements of the control */
    styles?: {
      /** Start node element */
      controlStartNode?: React.CSSProperties;
      /** Input node element */
      controlInputNode?: React.CSSProperties;
      /** Value node element */
      controlValueNode?: React.CSSProperties;
      /** Label node element */
      controlLabelNode?: React.CSSProperties;
      /** Helper text node element */
      controlHelperTextNode?: React.CSSProperties;
      /** End node element */
      controlEndNode?: React.CSSProperties;
    };
    /** CSS class name for the control */
    className?: string;
    /** Custom class names for individual elements of the control */
    classNames?: {
      /** Start node element */
      controlStartNode?: string;
      /** Input node element */
      controlInputNode?: string;
      /** Value node element */
      controlValueNode?: string;
      /** Label node element */
      controlLabelNode?: string;
      /** Helper text node element */
      controlHelperTextNode?: string;
      /** End node element */
      controlEndNode?: string;
    };
  };

export type SelectControlComponent<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = React.FC<
  SelectControlProps<Type, SelectOptionValue> & {
    ref?: React.Ref<HTMLElement>;
  }
>;

export type SelectBaseProps<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = Pick<SharedAccessibilityProps, 'accessibilityLabel'> &
  SelectState<Type, SelectOptionValue> &
  Pick<
    SelectControlProps<Type, SelectOptionValue>,
    | 'label'
    | 'placeholder'
    | 'helperText'
    | 'hiddenSelectedOptionsLabel'
    | 'removeSelectedOptionAccessibilityLabel'
    | 'startNode'
    | 'variant'
    | 'disabled'
    | 'labelVariant'
    | 'endNode'
    | 'align'
    | 'font'
    | 'bordered'
    | 'borderWidth'
    | 'focusedBorderWidth'
    | 'inputBackground'
    | 'labelColor'
    | 'labelFont'
    | 'readOnly'
    | 'borderRadius'
  > &
  Pick<SelectOptionProps<Type>, 'accessory' | 'media' | 'end'> &
  Pick<
    SelectDropdownProps<Type>,
    | 'selectAllLabel'
    | 'emptyOptionsLabel'
    | 'clearAllLabel'
    | 'hideSelectAll'
    | 'accessibilityRoles'
    | 'panelBackground'
    | 'panelBorderRadius'
  > & {
    /** Whether the select allows single or multiple selections */
    type?: Type;
    /** Array of options to display in the select dropdown. Can be individual options or groups with `label` and `options` */
    options: SelectOptionList<Type, SelectOptionValue>;
    /** Controlled open state of the dropdown */
    open?: boolean;
    /** Callback to update the open state */
    setOpen?: (open: boolean | ((open: boolean) => boolean)) => void;
    /** Whether clicking outside the dropdown should close it */
    disableClickOutsideClose?: boolean;
    /**
     * Whether to use compact styling for the select.
     * @deprecated Use `size="s"` instead. This will be removed in a future major release.
     * @deprecationExpectedRemoval v11
     */
    compact?: boolean;
    /**
     * Set the size of the select input.
     * @default l
     */
    size?: SelectSize;
    /** Initial open state when component mounts (uncontrolled mode) */
    defaultOpen?: boolean;
    /** Maximum number of selected options to show before truncating */
    maxSelectedOptionsToShow?: number;
    /** Custom component to render the dropdown container */
    SelectDropdownComponent?: SelectDropdownComponent<Type, SelectOptionValue>;
    /** Custom component to render the select control */
    SelectControlComponent?: SelectControlComponent<Type, SelectOptionValue>;
    /** Custom component to render individual options */
    SelectOptionComponent?: SelectOptionComponent<Type, SelectOptionValue>;
    /** Custom component to render the "Select All" option */
    SelectAllOptionComponent?: SelectOptionComponent<Type, SelectOptionValue>;
    /** Custom component to render when no options are available */
    SelectEmptyDropdownContentsComponent?: SelectEmptyDropdownContentComponent;
    /** Custom component to render group headers */
    SelectOptionGroupComponent?: SelectOptionGroupComponent<Type, SelectOptionValue>;
    /** Accessibility label for the control */
    controlAccessibilityLabel?: string;
    /** Inline styles for the root element */
    style?: React.CSSProperties;
    /** CSS class name for the root element */
    className?: string;
    /** Test ID for the root element */
    testID?: string;
  };

/**
 * Props for the Select component
 */
export type SelectProps<
  Type extends SelectType = 'single',
  SelectOptionValue extends string = string,
> = SelectBaseProps<Type, SelectOptionValue> & {
  /** Custom styles for individual elements of the Select component */
  styles?: {
    /** Root container element */
    root?: React.CSSProperties;
    /** Control element */
    control?: React.CSSProperties;
    /** Start node element */
    controlStartNode?: React.CSSProperties;
    /** Input node element */
    controlInputNode?: React.CSSProperties;
    /** Value node element */
    controlValueNode?: React.CSSProperties;
    /** Label node element */
    controlLabelNode?: React.CSSProperties;
    /** Helper text node element */
    controlHelperTextNode?: React.CSSProperties;
    /** End node element */
    controlEndNode?: React.CSSProperties;
    /** Blend styles for control interactivity */
    controlBlendStyles?: InteractableBlendStyles;
    /** Dropdown container element */
    dropdown?: React.CSSProperties;
    /** Option element */
    option?: React.CSSProperties;
    /** Option cell element */
    optionCell?: React.CSSProperties;
    /** Option content wrapper */
    optionContent?: React.CSSProperties;
    /** Option label element */
    optionLabel?: React.CSSProperties;
    /** Option description element */
    optionDescription?: React.CSSProperties;
    /** Option blend styles for interactivity */
    optionBlendStyles?: InteractableBlendStyles;
    /** Select all divider element */
    selectAllDivider?: React.CSSProperties;
    /** Empty contents container element */
    emptyContentsContainer?: React.CSSProperties;
    /** Empty contents text element */
    emptyContentsText?: React.CSSProperties;
    /** Option group element */
    optionGroup?: React.CSSProperties;
  };
  /** Custom class names for individual elements of the Select component */
  classNames?: {
    /** Root container element */
    root?: string;
    /** Control element */
    control?: string;
    /** Start node element */
    controlStartNode?: string;
    /** Input node element */
    controlInputNode?: string;
    /** Value node element */
    controlValueNode?: string;
    /** Label node element */
    controlLabelNode?: string;
    /** Helper text node element */
    controlHelperTextNode?: string;
    /** End node element */
    controlEndNode?: string;
    /** Dropdown container element */
    dropdown?: string;
    /** Option element */
    option?: string;
    /** Option cell element */
    optionCell?: string;
    /** Option content wrapper */
    optionContent?: string;
    /** Option label element */
    optionLabel?: string;
    /** Option description element */
    optionDescription?: string;
    /** Select all divider element */
    selectAllDivider?: string;
    /** Empty contents container element */
    emptyContentsContainer?: string;
    /** Empty contents text element */
    emptyContentsText?: string;
    /** Option group element */
    optionGroup?: string;
  };
};
