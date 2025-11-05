import {assert} from 'chai';
import view, {getViewFromBoundingBoxForEpsg3857} from '../../../src/map/view';

describe('getViewFromBoundingBoxForEpsg3857', function () {
	// Expected values calculated here https://epsg.io/transform#s_srs=3857&t_srs=4326

	it('returns expected view approximately', function () {
		// given params
		const bbox = {
			minLat: 0,
			maxLat: 90,
			minLon: 0,
			maxLon: 180,
		};

		// expected output params
		const expectedCenter = {lat: 45, lon: 90};
		const expectedBoxRange = 20000000; // 10000 km

		// no optLat given
		const output = view.getViewFromBoundingBoxForEpsg3857(bbox);

		assert.equal(output.center.lat, expectedCenter.lat);
		assert.equal(output.center.lon, expectedCenter.lon);
		assert.approximately(output.boxRange, expectedBoxRange, 100000);
	});

	it('returns expected view approximately 2', function () {
		// given params
		const bbox = {
			minLat: 50,
			maxLat: 51,
			minLon: 15,
			maxLon: 16,
		};

		// expected output params
		const expectedCenter = {lat: 50.5, lon: 15.5};
		const expectedBoxRange = 180000; // 111km

		// no optLat given
		const output = view.getViewFromBoundingBoxForEpsg3857(bbox);

		assert.equal(output.center.lat, expectedCenter.lat);
		assert.equal(output.center.lon, expectedCenter.lon);
		assert.approximately(output.boxRange, expectedBoxRange, 10000);
	});

	it('returns expected view approximately 3', function () {
		// given params
		const bbox = {
			minLat: 50.01,
			maxLat: 50.02,
			minLon: 15.01,
			maxLon: 15.02,
		};

		// expected output params
		const expectedCenter = {lat: 50.015, lon: 15.015};
		const expectedBoxRange = 1700; // 111km

		// no optLat given
		const output = view.getViewFromBoundingBoxForEpsg3857(bbox);

		assert.equal(output.center.lat, expectedCenter.lat);
		assert.equal(output.center.lon, expectedCenter.lon);
		assert.approximately(output.boxRange, expectedBoxRange, 100);
	});
});
