import {
	build
} from 'esbuild';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function bundle (format, outfile)
{
	return build({
		entryPoints : [
			'./src/ko-co.js'
		],
		format,
		outfile,
		bundle : true,
		minify : true,
		target : 'es2015'
	});
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

await Promise.all([
	bundle('esm', 'ko-co.js'),
	bundle('cjs', 'ko-co.cjs')
]);
