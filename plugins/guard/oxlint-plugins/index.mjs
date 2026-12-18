import { rule as italianCopyJson } from "./italian-copy-json.mjs";
import native from "./native-ports.mjs";
import p2 from "./plugin2.mjs";
import p3 from "./plugin3.mjs";
import { rule as handler_deps_repositories_only } from "./handler-deps-repositories-only.mjs";
import { rule as no_arbitrary_tailwind_size } from "./no-arbitrary-tailwind-size.mjs";
import { rule as no_as_cast } from "./no-as-cast.mjs";
import { rule as no_bare_use_require_permission } from "./no-bare-use-require-permission.mjs";
import { rule as no_bare_uuid_entity_id } from "./no-bare-uuid-entity-id.mjs";
import { rule as no_called_with_assertion } from "./no-called-with-assertion.mjs";
import { rule as no_camelcase_numeric_constant } from "./no-camelcase-numeric-constant.mjs";
import { rule as no_card_secondary } from "./no-card-secondary.mjs";
import { rule as no_command_execute_payload } from "./no-command-execute-payload.mjs";
import { rule as no_console_log_warn } from "./no-console-log-warn.mjs";
import { rule as no_declare_then_assign_constructor } from "./no-declare-then-assign-constructor.mjs";
import { rule as no_destructure_input } from "./no-destructure-input.mjs";
import { rule as no_dynamic_error_message } from "./no-dynamic-error-message.mjs";
import { rule as no_dynamodb_scan } from "./no-dynamodb-scan.mjs";
import { rule as no_enabled_on_is_valid } from "./no-enabled-on-is-valid.mjs";
import { rule as no_enum_type_from_z_infer } from "./no-enum-type-from-z-infer.mjs";
import { rule as no_envelope_typed_execute } from "./no-envelope-typed-execute.mjs";
import { rule as no_expect_in_story_play } from "./no-expect-in-story-play.mjs";
import { rule as no_fields_update } from "./no-fields-update.mjs";
import { rule as no_handler_construction_in_route } from "./no-handler-construction-in-route.mjs";
import { rule as no_handler_deps_on_handler } from "./no-handler-deps-on-handler.mjs";
import { rule as no_handler_free_function_with_deps } from "./no-handler-free-function-with-deps.mjs";
import { rule as no_hex_color_literal } from "./no-hex-color-literal.mjs";
import { rule as no_inline_query_key } from "./no-inline-query-key.mjs";
import { rule as no_legacy_vocab_in_persistence_file } from "./no-legacy-vocab-in-persistence-file.mjs";
import { rule as no_link_onclick_without_href } from "./no-link-onclick-without-href.mjs";
import { rule as no_list_by_method } from "./no-list-by-method.mjs";
import { rule as no_literal_motion_duration } from "./no-literal-motion-duration.mjs";
import { rule as no_locale_string_methods } from "./no-locale-string-methods.mjs";
import { rule as no_maybe_prefix } from "./no-maybe-prefix.mjs";
import { rule as no_module_level_let } from "./no-module-level-let.mjs";
import { rule as no_onclick_navigate } from "./no-onclick-navigate.mjs";
import { rule as no_original_display_wrapper } from "./no-original-display-wrapper.mjs";
import { rule as no_partial_on_nullable_schema } from "./no-partial-on-nullable-schema.mjs";
import { rule as no_process_env_in_core } from "./no-process-env-in-core.mjs";
import { rule as no_randomness_in_mutator } from "./no-randomness-in-mutator.mjs";
import { rule as no_raw_form_elements } from "./no-raw-form-elements.mjs";
import { rule as no_raw_table_elements } from "./no-raw-table-elements.mjs";
import { rule as no_raw_tailwind_spacing } from "./no-raw-tailwind-spacing.mjs";
import { rule as no_render_smoke_test_name } from "./no-render-smoke-test-name.mjs";
import { rule as no_repo_extends_persistence } from "./no-repo-extends-persistence.mjs";
import { rule as no_repo_private_normalize } from "./no-repo-private-normalize.mjs";
import { rule as no_returntype_of_module_factory } from "./no-returntype-of-module-factory.mjs";
import { rule as no_route_factory_test_deps_seam } from "./no-route-factory-test-deps-seam.mjs";
import { rule as no_screaming_case_list } from "./no-screaming-case-list.mjs";
import { rule as no_sentry_capture } from "./no-sentry-capture.mjs";
import { rule as no_silent_pass_catch } from "./no-silent-pass-catch.mjs";
import { rule as no_single_letter_identifier } from "./no-single-letter-identifier.mjs";
import { rule as no_sst_stage_branching_in_stack } from "./no-sst-stage-branching-in-stack.mjs";
import { rule as no_state_reexposing_getter } from "./no-state-reexposing-getter.mjs";
import { rule as no_static_async_method } from "./no-static-async-method.mjs";
import { rule as no_svg_import } from "./no-svg-import.mjs";
import { rule as no_switch_default_without_never } from "./no-switch-default-without-never.mjs";
import { rule as no_switch_without_default } from "./no-switch-without-default.mjs";
import { rule as no_testing_library_render } from "./no-testing-library-render.mjs";
import { rule as no_undefined_assignment } from "./no-undefined-assignment.mjs";
import { rule as no_use_mock_data_toggle } from "./no-use-mock-data-toggle.mjs";
import { rule as no_vendor_sdk_in_modules } from "./no-vendor-sdk-in-modules.mjs";
import { rule as no_wait_for_timeout } from "./no-wait-for-timeout.mjs";
import { rule as prefer_array_methods } from "./prefer-array-methods.mjs";

export default {
  meta: { name: "plannix" },
  rules: {
    ...p2.rules,
    ...p3.rules,
    ...native.rules,
    ...handler_deps_repositories_only.rules,
    ...no_arbitrary_tailwind_size.rules,
    ...no_as_cast.rules,
    ...no_bare_use_require_permission.rules,
    ...no_bare_uuid_entity_id.rules,
    ...no_called_with_assertion.rules,
    ...no_camelcase_numeric_constant.rules,
    ...no_card_secondary.rules,
    ...no_command_execute_payload.rules,
    ...no_console_log_warn.rules,
    ...no_declare_then_assign_constructor.rules,
    ...no_destructure_input.rules,
    ...no_dynamic_error_message.rules,
    ...no_dynamodb_scan.rules,
    ...no_enabled_on_is_valid.rules,
    ...no_enum_type_from_z_infer.rules,
    ...no_envelope_typed_execute.rules,
    ...no_expect_in_story_play.rules,
    ...no_fields_update.rules,
    ...no_handler_construction_in_route.rules,
    ...no_handler_deps_on_handler.rules,
    ...no_handler_free_function_with_deps.rules,
    ...no_hex_color_literal.rules,
    ...no_inline_query_key.rules,
    ...no_legacy_vocab_in_persistence_file.rules,
    ...no_link_onclick_without_href.rules,
    ...no_list_by_method.rules,
    ...no_literal_motion_duration.rules,
    ...no_locale_string_methods.rules,
    ...no_maybe_prefix.rules,
    ...no_module_level_let.rules,
    ...no_onclick_navigate.rules,
    ...no_original_display_wrapper.rules,
    ...no_partial_on_nullable_schema.rules,
    ...no_process_env_in_core.rules,
    ...no_randomness_in_mutator.rules,
    ...no_raw_form_elements.rules,
    ...no_raw_table_elements.rules,
    ...no_raw_tailwind_spacing.rules,
    ...no_render_smoke_test_name.rules,
    ...no_repo_extends_persistence.rules,
    ...no_repo_private_normalize.rules,
    ...no_returntype_of_module_factory.rules,
    ...no_route_factory_test_deps_seam.rules,
    ...no_screaming_case_list.rules,
    ...no_sentry_capture.rules,
    ...no_silent_pass_catch.rules,
    ...no_single_letter_identifier.rules,
    ...no_sst_stage_branching_in_stack.rules,
    ...no_state_reexposing_getter.rules,
    ...no_static_async_method.rules,
    ...no_svg_import.rules,
    ...no_switch_default_without_never.rules,
    ...no_switch_without_default.rules,
    ...no_testing_library_render.rules,
    ...no_undefined_assignment.rules,
    ...no_use_mock_data_toggle.rules,
    ...no_vendor_sdk_in_modules.rules,
    ...no_wait_for_timeout.rules,
    ...prefer_array_methods.rules,
    "italian-copy-json": italianCopyJson,
  },
};
