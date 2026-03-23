import {
    createIntegration,
    createComponent,
    ExposableError,
} from '@gitbook/runtime';

export default createIntegration({
    components: [],
    fetch: async (request, context) => {
        const clientId =
            context.environment.spaceInstallation?.configuration?.client_id;

        if (!clientId) {
            throw new ExposableError('Missing Reo Client ID in configuration.');
        }

        return new Response(
            `<!-- Start of Reo Javascript -->
<script type="text/javascript">
  !function(){var e,t,n;
  e="${clientId}",
  t=function(){Reo.init({clientID:"${clientId}"})},
  (n=document.createElement("script")).src="https://static.reo.dev/"+e+"/reo.js",
  n.defer=true,
  n.onload=t,
  document.head.appendChild(n)}();
</script>
<!-- End of Reo Javascript -->`,
            { headers: { 'Content-Type': 'text/html' } }
        );
    },
});
