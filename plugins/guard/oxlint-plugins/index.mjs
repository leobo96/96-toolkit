import { rule as italianCopyJson } from "./italian-copy-json.mjs";
import native from "./native-ports.mjs";
import p2 from "./plugin2.mjs";
import p3 from "./plugin3.mjs";
import hallmark from "./hallmark.mjs";
import handler_deps_repositories_only from "./handler-deps-repositories-only.mjs";
import no_arbitrary_tailwind_size from "./no-arbitrary-tailwind-size.mjs";
import no_as_cast from "./no-as-cast.mjs";
import no_bare_use_require_permission from "./no-bare-use-require-permission.mjs";
import no_bare_uuid_entity_id from "./no-bare-uuid-entity-id.mjs";
import no_called_with_assertion from "./no-called-with-assertion.mjs";
import no_camelcase_numeric_constant from "./no-camelcase-numeric-constant.mjs";
import no_card_secondary from "./no-card-secondary.mjs";
import no_command_execute_payload from "./no-command-execute-payload.mjs";
import no_console_log_warn from "./no-console-log-warn.mjs";
import no_declare_then_assign_constructor from "./no-declare-then-assign-constructor.mjs";
import no_destructure_input from "./no-destructure-input.mjs";
import no_dynamic_error_message from "./no-dynamic-error-message.mjs";
import no_dynamodb_scan from "./no-dynamodb-scan.mjs";
import no_enabled_on_is_valid from "./no-enabled-on-is-valid.mjs";
import no_enum_type_from_z_infer from "./no-enum-type-from-z-infer.mjs";
import no_envelope_typed_execute from "./no-envelope-typed-execute.mjs";
import no_expect_in_story_play from "./no-expect-in-story-play.mjs";
import no_fields_update from "./no-fields-update.mjs";
import no_handler_construction_in_route from "./no-handler-construction-in-route.mjs";
import no_handler_deps_on_handler from "./no-handler-deps-on-handler.mjs";
import no_handler_free_function_with_deps from "./no-handler-free-function-with-deps.mjs";
import no_hex_color_literal from "./no-hex-color-literal.mjs";
import no_inline_query_key from "./no-inline-query-key.mjs";
import no_legacy_vocab_in_persistence_file from "./no-legacy-vocab-in-persistence-file.mjs";
import no_link_onclick_without_href from "./no-link-onclick-without-href.mjs";
import no_list_by_method from "./no-list-by-method.mjs";
import no_literal_motion_duration from "./no-literal-motion-duration.mjs";
import no_locale_string_methods from "./no-locale-string-methods.mjs";
import no_maybe_prefix from "./no-maybe-prefix.mjs";
import no_module_level_let from "./no-module-level-let.mjs";
import no_onclick_navigate from "./no-onclick-navigate.mjs";
import no_original_display_wrapper from "./no-original-display-wrapper.mjs";
import no_partial_on_nullable_schema from "./no-partial-on-nullable-schema.mjs";
import no_process_env_in_core from "./no-process-env-in-core.mjs";
import no_randomness_in_mutator from "./no-randomness-in-mutator.mjs";
import no_raw_form_elements from "./no-raw-form-elements.mjs";
import no_raw_table_elements from "./no-raw-table-elements.mjs";
import no_raw_tailwind_spacing from "./no-raw-tailwind-spacing.mjs";
import no_render_smoke_test_name from "./no-render-smoke-test-name.mjs";
import no_repo_extends_persistence from "./no-repo-extends-persistence.mjs";
import no_repo_private_normalize from "./no-repo-private-normalize.mjs";
import no_returntype_of_module_factory from "./no-returntype-of-module-factory.mjs";
import no_route_factory_test_deps_seam from "./no-route-factory-test-deps-seam.mjs";
import no_screaming_case_list from "./no-screaming-case-list.mjs";
import no_sentry_capture from "./no-sentry-capture.mjs";
import no_silent_pass_catch from "./no-silent-pass-catch.mjs";
import no_single_letter_identifier from "./no-single-letter-identifier.mjs";
import no_sst_stage_branching_in_stack from "./no-sst-stage-branching-in-stack.mjs";
import no_state_reexposing_getter from "./no-state-reexposing-getter.mjs";
import no_static_async_method from "./no-static-async-method.mjs";
import no_svg_import from "./no-svg-import.mjs";
import no_switch_default_without_never from "./no-switch-default-without-never.mjs";
import no_switch_without_default from "./no-switch-without-default.mjs";
import no_testing_library_render from "./no-testing-library-render.mjs";
import no_undefined_assignment from "./no-undefined-assignment.mjs";
import no_use_mock_data_toggle from "./no-use-mock-data-toggle.mjs";
import no_vendor_sdk_in_modules from "./no-vendor-sdk-in-modules.mjs";
import no_wait_for_timeout from "./no-wait-for-timeout.mjs";
import prefer_array_methods from "./prefer-array-methods.mjs";
import no_db_raw from "./no-db-raw.mjs";
import no_form_proxy_read from "./no-form-proxy-read.mjs";
import no_handler_logging from "./no-handler-logging.mjs";
import no_import_reexport from "./no-import-reexport.mjs";
import no_story_meta_title from "./no-story-meta-title.mjs";

export default {
  meta: { name: "plannix" },
  rules: {
    ...p2.rules,
    ...p3.rules,
    ...native.rules,
    ...hallmark.rules,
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
    ...no_db_raw.rules,
    ...no_form_proxy_read.rules,
    ...no_handler_logging.rules,
    ...no_import_reexport.rules,
    ...no_story_meta_title.rules,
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
